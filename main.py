from openai import OpenAI

client = OpenAI(
    api_key="oxa_live_dfb0f322f86081f1861c1e9d6f55224f25fac03650373842",
    base_url="https://oxalpha.run/api/v1",
)

res = client.chat.completions.create(
    model="ox-alpha",
    messages=[{"role": "user", "content": "Explain your 1M context in one line."}],
)

print(res.choices[0].message.content)