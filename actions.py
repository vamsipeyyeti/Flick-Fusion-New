
"""Custom Rasa action for Flick Fusion.

Reads the RapidAPI key securely from the server environment.
Never expose API keys in frontend JavaScript or public repositories.
"""

from __future__ import annotations

import json
import os
from typing import Any, Dict, List, Text
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from rasa_sdk import Action, Tracker
from rasa_sdk.executor import CollectingDispatcher


class ActionGetAiResponse(Action):

    def name(self) -> Text:
        return "action_get_ai_response"

    def run(
        self,
        dispatcher: CollectingDispatcher,
        tracker: Tracker,
        domain: Dict[Text, Any],
    ) -> List[Dict[Text, Any]]:

        # Get the user's latest message.
        latest_message = tracker.latest_message or {}
        user_question = str(latest_message.get("text") or "").strip()

        if not user_question:
            dispatcher.utter_message(
                text="Tell me a genre or mood and I'll suggest movies."
            )
            return []

        # Read API key from environment variables.
        api_key = os.environ.get("RAPIDAPI_KEY")

        if not api_key:
            dispatcher.utter_message(
                text=(
                    "The movie assistant backend is not configured yet. "
                    "Please use the demo recommendations for now."
                )
            )
            return []

        # Prepare API request.
        payload = {
            "messages": [
                {
                    "role": "user",
                    "content": user_question,
                }
            ],
            "system_prompt": (
                "You are Flick Fusion, a friendly movie recommendation assistant. "
                "Recommend relevant movie titles based on the user's genre "
                "or mood. Give a short explanation for each recommendation. "
                "Keep responses concise and helpful."
            ),
            "temperature": 0.7,
            "top_k": 5,
            "top_p": 0.9,
            "max_tokens": 256,
        }

        request = Request(
            "https://chatgpt-42.p.rapidapi.com/matag2",
            data=json.dumps(payload).encode("utf-8"),
            headers={
                "X-RapidAPI-Key": api_key,
                "X-RapidAPI-Host": "chatgpt-42.p.rapidapi.com",
                "Content-Type": "application/json",
            },
            method="POST",
        )

        # Send request and process the response.
        try:

            with urlopen(request, timeout=20) as response:
                response_data = json.loads(
                    response.read().decode("utf-8")
                )

            if not isinstance(response_data, dict):
                raise ValueError("Unexpected API response format.")

            answer = response_data.get("result")

            if not answer:
                answer = (
                    "I couldn't find a recommendation just now. "
                    "Please try another genre."
                )

            dispatcher.utter_message(text=str(answer))

        except HTTPError as error:

            dispatcher.utter_message(
                text=(
                    "The movie recommendation service returned an error. "
                    "Please try again later."
                )
            )

        except (URLError, TimeoutError, ValueError, OSError):

            dispatcher.utter_message(
                text=(
                    "I couldn't connect to the movie recommendation service. "
                    "Please try again later."
                )
            )

        except Exception:

            dispatcher.utter_message(
                text="Something went wrong. Please try again."
            )

        return []
