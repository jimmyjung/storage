import os
import sys

from openai import OpenAI


def main() -> None:
    api_key = os.environ.get("OPENAI_API_KEY")
    if not api_key:
        sys.exit("OPENAI_API_KEY 환경변수를 설정해 주세요.")

    client = OpenAI(api_key=api_key)
    messages = [{"role": "system", "content": "You are a helpful assistant."}]

    print("심플 챗 (종료: Ctrl+C 또는 빈 입력)")
    while True:
        try:
            question = input("나: ").strip()
        except (EOFError, KeyboardInterrupt):
            print()
            return

        if not question:
            return

        messages.append({"role": "user", "content": question})
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages,
        )
        answer = response.choices[0].message.content
        messages.append({"role": "assistant", "content": answer})
        print(f"AI: {answer}\n")


if __name__ == "__main__":
    main()
