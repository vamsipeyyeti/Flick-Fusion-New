"""Custom Rasa action for Flick Fusion.

The RapidAPI key is read from the server environment. Never commit a real key
or expose it in browser-side JavaScript or a public GitHub repository.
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
        user_question = (tracker.latest_message or {}).get("text", "").strip()
        if not user_question:
            dispatcher.utter_message(text="Tell me a genre or mood and I'll suggest movies.")
            return []

        api_key = os.environ.get("RAPIDAPI_KEY")
        if not api_key:
            dispatcher.utter_message(
                text="The movie assistant backend is not fully configured yet. "
                "Please use the website's demo recommendations for now."
            )
            return []

        payload = json.dumps(
            {
                "messages": [{"role": "user", "content": user_question}],
                "system_prompt": (
                    "You are Flick Fusion, a concise movie recommendation assistant. "
                    "Recommend movie titles based on the user's genre or mood."
                ),
                "temperature": 0.7,
                "top_k": 5,
                "top_p": 0.9,
                "max_tokens": 256,
            }
        ).encode("utf-8")
        request = Request(
            "https://chatgpt-42.p.rapidapi.com/matag2",
            data=payload,
            headers={
                "X-RapidAPI-Key": api_key,
                "X-RapidAPI-Host": "chatgpt-42.p.rapidapi.com",
                "Content-Type": "application/json",
            },
            method="POST",
        )

        try:
            with urlopen(request, timeout=20) as response:
                response_data = json.loads(response.read().decode("utf-8"))
            answer = response_data.get("result") or (
                "I couldn't find a recommendation just now. Please try another genre."
            )
            dispatcher.utter_message(text=str(answer))
        except (HTTPError, URLError, TimeoutError, ValueError, OSError):
            dispatcher.utter_message(
                text="I couldn't reach the recommendation service. Please try again later."
            )

        return []
