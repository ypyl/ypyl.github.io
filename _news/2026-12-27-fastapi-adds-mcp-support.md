---
layout: post
title: "FastAPI Adds MCP Support Through app.mcp() and FastMCP"
date: 2026-12-27
categories: news
---

FastAPI **0.169.0**, released on **2026-12-27**, adds Model Context Protocol support through `app.mcp()` and FastMCP in PR **#17036** by creator Sebastián Ramírez. Installing the `mcp` extra (`uv add "fastapi[standard,mcp]"`) includes FastMCP, and `app.mcp()` creates a FastMCP server at `/mcp` that clients reach over Streamable HTTP.

The documented pattern exposes a Python function as an MCP tool with `@mcp.tool`. For simple functions without dependencies, the same function can also be used as a path operation by stacking `@mcp.tool` and `@app.get()`, with the MCP server path customizable through `app.mcp("/assistant")`. FastMCP reads the function's docstring and type annotations to describe the tool and its arguments.

The docs carry one security caveat: FastAPI dependencies, including global dependencies, do not apply to MCP tools, and by default anyone who can reach the MCP server can call its tools. Protecting the server requires a FastMCP authentication provider passed as `app.mcp(auth=...)`, and FastMCP's own dependency injection can be combined with FastAPI's `Depends()` through `MCPDepends` in an `Annotated` type.

**Related:** [Official Swift SDK for MCP Reaches 1.0 in Collaboration With Apple](/news/2026/12/26/swift-sdk-for-mcp-1-0/)

[FastAPI Release Notes](https://fastapi.tiangolo.com/release-notes/) · [FastAPI MCP docs](https://fastapi.tiangolo.com/tutorial/mcp/) · [Post](https://x.com/tiangolo/status/2137179284095545404)
