---
title: Learning Spring AI
date: 2026-12-05
tag: Programming
category: tech
---

Recently, I spent some time learning Spring AI to understand the latest AI topics, such as tool calling, MCP servers and RAG. I used my existing UK Weather API project to build a sample MCP server.

Here is the workflow and architecture:

![Architecture diagram: a user sends a curl request to saturn-ai-mcp-client (port 8092, ChatClient), which asks Ollama (gemma4:12b) and calls the MCP server (port 8091, /mcp). The MCP server's WeatherTool methods fetch data from the Met Office DataHub API, and the client returns the answer to the user. Claude Code can also connect to the MCP server directly.](/images/posts/saturn_mcp_weather_architecture.png)

1. Ask. The user sends a question with curl to /api/weather/ask on saturn-ai-mcp-client (:8092).
2. Prompt the LLM. The client sends gemma4 (via Ollama) the system prompt, the user's question and the tool definitions (name, description and input schema) it discovered from the MCP server.
3. Tool call. gemma4 decides it needs data and replies with a tool_call instead of an answer, for example getDailyWeather(cityName="London").
4. Invoke the tool. The client forwards the call to the MCP server (:8091, /mcp) as an MCP tools/call request over Streamable HTTP.
5. Fetch the data. WeatherTool calls the Met Office DataHub API, then trims the response by removing unneeded fields, filtering out past dates and converting weather codes to text.
6. Return the result. The MCP server sends the tool result back to the client. The client then calls the LLM again with the original conversation plus the tool result (this repeats step 2).
7. Answer. gemma4 writes the final answer from the tool result, and the client returns it to the user.

### Example

![Terminal screenshot: curl sends "What is the weather forcast for london tomorrow?" to localhost:8092/api/weather/ask, and the reply says that tomorrow in London the maximum temperature is expected to be around 8.39°C with a minimum of 5.16°C, with a 50% chance of precipitation during the day and 10% at night.](/images/posts/saturn_mcp_server_example.png)

### Summary

What I learned from these projects:
- How to build an MCP server with Spring AI tools.
- With limited context and tokens, structured output is important.
- Clear descriptions of the tools that the MCP server offers to the MCP client are also important.

### Related repositories
1. [uk-weather-services](https://github.com/skleung1981/uk-weather-services)
2. [saturn-ai-mcp-server](https://github.com/skleung1981/saturn-ai-mcp-server)
3. [saturn-ai-mcp-client](https://github.com/skleung1981/saturn-ai-mcp-client)
