---
title: 'What Is an AI Agent? How It Works, With Everyday Examples'
seoTitle: 'What Is an AI Agent? Everyday Examples'
description: 'What is an AI agent? It is an AI system that plans, uses tools and checks results in a loop to finish a goal. See how it works with everyday examples.'
topic: agents
status: live
image: ../../assets/guides/ai-agents/cover.png
imageAlt: 'Blueprint-style cover card titled What is an AI agent, with a subtitle about an AI that plans, uses tools, checks what happened and repeats, and icons of a robot, a gear and a refresh arrow'
ogImage: /og/guides/ai-agents.png
theme: blueprint
primaryKeyword: 'what is an ai agent'
keywords:
  - 'what is an ai agent'
  - 'what is an ai agent in simple terms'
  - 'how do ai agents work'
  - 'ai agents examples'
  - 'ai agents vs chatbots'
  - 'what can ai agents do'
  - 'are ai agents safe'
takeaways:
  - 'An AI agent is a language model that uses tools, reads the results and repeats that loop until a goal is met or a limit stops it.'
  - 'A chatbot answers once, a workflow follows steps that people fixed in advance, and an agent chooses its own next step.'
  - 'Typical tools are web search, files, a calculator or code, email, a calendar and other software, and the tools set what the agent can do.'
  - 'Small mistakes can pile up over many steps, so long tasks tend to go wrong more often than short ones, and agents need step limits and human approval for risky actions.'
  - 'Before trusting an agent with a real task, limit its access, require approval for money, messages and deletions, cap its steps, and check its work.'
faq:
  - q: 'What is an AI agent in simple terms?'
    a: 'An AI agent is a program built around a language model that can take actions, not just write text. You give it a goal. It decides on a step, uses a tool such as a web search or a file reader, looks at the result, and repeats until it thinks the job is done or hits a limit.'
  - q: 'Is ChatGPT an AI agent?'
    a: 'A plain chat is not an agent, because it answers your message and stops. Many chat apps can also switch on tools, such as web search or running code, and can then work through several steps on their own. Whether it counts as an agent depends on how much it decides and does by itself.'
  - q: 'What is the difference between an AI agent and agentic AI?'
    a: 'There is no single official line. People use agentic AI as a loose label for systems that act with some independence, and AI agent for one such system. Anthropic calls both fixed workflows and self-directing agents "agentic systems", and keeps the word agent for the second kind. When a product uses either word, ask what it can do without asking you first.'
  - q: 'What tools can an AI agent use?'
    a: 'Common ones are web search, reading and editing files, a calculator or code runner, email, a calendar, and other software through connections. A standard called the Model Context Protocol, or MCP, is one way to connect an agent to such tools. An agent can only do what its tools allow, so the tool list sets its power.'
  - q: 'Are AI agents safe to use?'
    a: 'They can be, when you limit what they can touch. The risks are real: an agent can act on a wrong guess, read a web page with hidden instructions, or run up costs in a long loop. OWASP advises giving a model only the access it needs and adding human approval before high-risk actions.'
  - q: 'Do I need an AI agent for my business?'
    a: 'Often not. Anthropic advises starting with the simplest option and adding complexity only when it clearly helps. A single well-written request, or a fixed set of steps, handles many jobs. An agent fits open-ended work where you cannot list the steps in advance, and where a mistake is cheap to catch.'
sources:
  - title: 'Anthropic: Building effective AI agents'
    url: 'https://www.anthropic.com/research/building-effective-agents'
    checked: 2026-11-29
  - title: 'Yao et al. 2022: ReAct, Synergizing Reasoning and Acting in Language Models'
    url: 'https://arxiv.org/abs/2210.03629'
    checked: 2026-11-29
  - title: 'Claude docs: Tool use with Claude'
    url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview'
    checked: 2026-11-29
  - title: 'Model Context Protocol: What is MCP?'
    url: 'https://modelcontextprotocol.io/docs/getting-started/intro'
    checked: 2026-11-29
  - title: 'OpenAI API docs: Agents'
    url: 'https://developers.openai.com/api/docs/guides/agents/'
    checked: 2026-11-29
  - title: 'Hugging Face Agents Course: What is an Agent?'
    url: 'https://huggingface.co/learn/agents-course/unit1/what-are-agents'
    checked: 2026-11-29
  - title: 'AWS: What are AI agents?'
    url: 'https://aws.amazon.com/what-is/ai-agents/'
    checked: 2026-11-29
  - title: 'OWASP GenAI Security Project: LLM01 Prompt Injection'
    url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/'
    checked: 2026-11-29
pubDate: 2026-11-29
tracks:
  - ai-engineer
---
An AI agent is an AI system that works toward a goal by taking actions, not just by writing text. It plans a step, uses a tool, looks at what came back, and repeats until the goal is met or a limit stops it. Under the hood sits a language model, the same kind of program behind a chatbot. The difference is the loop around it and the tools it can use.

You may have seen the word on a product page and wondered whether it means anything. It does, but it gets stretched. Knowing the plain meaning helps you tell a real agent from a chatbot with a new label. It also helps you decide what you would trust one to do with your inbox, your files or your money.

## How is an AI agent different from a chatbot?

A chatbot answers once. You send a message, it writes a reply, and it stops. An AI agent takes a goal and works on it over many steps, using tools along the way and deciding for itself what to do next.

Between the two sits a third thing, the workflow. Anthropic, the company behind Claude, draws the line in its article on [building effective agents](https://www.anthropic.com/research/building-effective-agents). In a workflow, language models and tools are run through paths that people wrote in code beforehand. In an agent, the model directs its own process and its own use of tools.

| | Chatbot | Workflow | Agent |
|---|---|---|---|
| Who picks the steps | Nobody, there is one step | People, in advance | The model, as it goes |
| Uses tools | Usually not | Yes, in a fixed order | Yes, as it decides |
| Number of steps | One reply | Set ahead of time | Not known ahead of time |
| Example | "Explain this word" | Read each email, label it, file it | "Find three supplier quotes" |

The lines blur in real products, and the same app can act like a chatbot one minute and an agent the next. A useful question is simply: who decides the next step, a person's script or the model?

![Two columns comparing a workflow, where people fix the steps in advance, with an agent, where the model chooses the next step and the path differs from run to run](../../assets/guides/ai-agents/workflow-vs-agent.png)

*A chatbot is the simplest case, and the real choice is usually between a script and a model that improvises.*

> **In short:** a chatbot replies once, a workflow follows steps people wrote, and an agent chooses its own steps while it works.

## How does an AI agent work step by step?

An agent works in a loop of four moves: plan the next step, act by using a tool, observe the result, and decide whether to continue. The loop repeats until the job is done or something stops it. A new office assistant works the same way: make a call, hear the answer, decide what to do next.

Anthropic describes agents as language models using tools based on feedback from their environment, in a loop. The idea has an earlier research root. A 2022 paper by Yao and colleagues, [ReAct](https://arxiv.org/abs/2210.03629), had a model alternate between written reasoning and actions such as querying Wikipedia. The authors report that mixing the two helped the model plan, track progress and recover from errors.

The surprising part is who does the "acting". The model itself only writes text. According to the [Claude tool use docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), it returns a structured request naming a tool, and then either the app built around the model or the AI company's own servers actually run it. The result goes back to the model as new text, and the model reads it and picks the next move.

![A four-part loop: plan the next step, act with a tool, observe the result, decide whether to finish, try again or ask a person](../../assets/guides/ai-agents/agent-loop.png)

*Each pass through the loop adds the tool's result to what the model can see, which is how it changes course.*

That last point connects to the [context window](/guides/context-window/), the amount of text a model can hold in view at once. Every tool result goes into it, so a long task fills it up. OpenAI's [agents documentation](https://developers.openai.com/api/docs/guides/agents/) describes agents as systems that can plan and complete tasks using tools and keep context across steps. The model underneath is a [large language model](/guides/what-is-an-llm/), and some agents use a [reasoning model](/guides/reasoning-models/), which writes out its working before each step.

### An office assistant with limited keys

The easiest way to hold the whole idea is a new office assistant. You give them a goal and a to-do list. They get access to the filing cabinet, the phone and the email. They act, check what happened, and decide the next step. And you tell them to ask before spending money or sending anything important.

![Pairs matching a new office assistant to an AI agent: goal and to-do list to task and plan, filing cabinet phone and email to tools, checking each call to reading tool results, asking before spending to human approval](../../assets/guides/ai-agents/office-assistant.png)

*The keys you hand over matter more than how clever the assistant is.*

The comparison stops in one place. A human assistant senses when something feels off, such as an odd request or a strange invoice. An agent often has no such sense, and it may carry on with whatever text it has read, even if that text was planted.

### What tools can an AI agent use?

An agent can use any tool its builder connects: web search, files, a calculator or code runner, email, a calendar, and other software. The tools set the agent's reach. A model with no tools can only write text.

The [Hugging Face agents course](https://huggingface.co/learn/agents-course/unit1/what-are-agents) describes an agent as two parts: the model is the "brain" that reasons and decides, and the tools are the "body" that does things. It gives an email tool as one example, a small function that sends a message to a recipient. Here are common types.

| Tool | What the agent does with it | Example task |
|---|---|---|
| Web search | Finds current pages | Compare supplier prices |
| File access | Reads and edits documents | Summarize a folder of reports |
| Calculator or code | Runs exact math and scripts | Add up an expense sheet |
| Email | Reads and sends messages | Draft replies to routine questions |
| Calendar | Checks free times, books slots | Find a time for three people |
| Other software | Acts in apps through connections | Update a customer record |

Connecting each tool one by one is slow. The [Model Context Protocol](https://modelcontextprotocol.io/docs/getting-started/intro), or MCP, is an open standard for connecting AI applications to external systems. Its own page gives examples such as agents reading a Google Calendar. When an agent looks things up in your documents, it often uses the approach in the guide on [RAG](/guides/rag/), short for retrieval-augmented generation.

## A worked example: finding three supplier quotes

Say you ask an agent: "Find three supplier quotes for 500 branded notebooks and put them in a table." Here is one plausible run. The exact steps differ by product, but the shape is the same.

1. **Plan.** The agent writes down what it needs: three suppliers, a price for 500 units, a delivery time, and a table at the end.
2. **Act.** It uses a web search tool with a query such as "custom branded notebooks bulk 500 units price".
3. **Observe.** It reads the search results. Two pages list prices. One says "contact us for a quote".
4. **Decide.** Two of three are found, so it goes on. It plans a second search for the missing supplier.
5. **Act and observe again.** It opens a supplier page with a file reader or browser tool and finds a price per notebook and the minimum order.
6. **Check.** It does the sum with a calculator tool: 500 notebooks at $2.40 each is 500 × 2.40 = $1,200. Doing the sum with a tool matters, because models are often shaky at arithmetic, as the guide on [why AI is bad at math](/guides/bad-at-maths/) shows.
7. **Stop.** With three quotes in hand, it builds the table and reports back. If it can't find a third supplier after a set number of tries, a good setup makes it stop and tell you instead of guessing.

Step 7 has a stopping rule. Anthropic's article suggests limits such as a maximum number of steps to keep an agent under control. And look at what you didn't write: you never listed those steps. The agent chose them.

> **In short:** the agent plans, searches, reads, checks with a calculator, and stops when it has what you asked for or reaches its step limit.

## What are examples of AI agents in everyday life?

The most common examples are coding helpers, research helpers and inbox or booking helpers. Each one follows the same loop with different tools. Products change quickly, so these are kinds of agent, not recommendations.

- A coding helper reads a project's files, edits code, runs the tests, reads the failures and tries again. Tests give it clear feedback, which is why coding is a common early use.
- A research helper searches the web, opens pages, notes what each says, and drafts a summary with links. You still need to open those links.
- An inbox helper sorts incoming email, drafts replies and suggests meeting times from your calendar. Sending is the step you may want to approve.
- A booking helper compares options and fills in forms. Paying is the step you will definitely want to approve.
- A support helper looks up an order and answers a customer. [AWS](https://aws.amazon.com/what-is/ai-agents/) gives a similar example: an agent asks questions, looks things up in internal documents, and passes the case to a human if it can't resolve it.

In most of these, the risky step is the one where something leaves your computer: a sent email, a payment, a reply to a customer.

## Why do AI agents make mistakes on long tasks?

Agents make mistakes on long tasks because small errors pile up. A wrong guess in step two becomes the starting point for step three, and the loop may not catch it. Anthropic names "compounding errors" and higher costs as the price of autonomy.

Here is arithmetic you can check. Suppose each step is right 95% of the time. That sounds good. Over 10 steps, the chance that every step is right is 0.95 multiplied by itself 10 times, about 60%. Over 20 steps it falls to about 36%. At 99% per step, 20 steps still gives about 82%. These percentages are an illustration of the math, not measured results for any product. Real agents can recover from some errors, but the direction holds: more steps, more chances to go wrong.

There are other causes too. A long run fills the [context window](/guides/context-window/), and details in the middle of a long text are easier for a model to miss. Each loop also costs money when you pay by usage, because every model call is billed by the amount of text, counted in [tokens](/guides/tokens/). So a stuck loop that never stops is a cost risk as well. And the agent may misread a tool result and carry on confidently.

> **In short:** each extra step is another chance for a mistake, and mistakes build on each other, so long tasks need checkpoints and a hard stop.

## Are AI agents safe?

AI agents can be used safely, but only with limits, because an agent can act on its mistakes. The three main risks are access to the wrong things, hidden instructions in what it reads, and the cost of long loops.

**Access.** If an agent can reach your whole email account, one wrong decision can affect all of it. [OWASP](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), a nonprofit security group, advises restricting a model to the minimum access it needs. It also recommends human approval controls for privileged actions.

**Hidden instructions.** An agent reads pages, emails and files, and a model can't always tell your instructions from text someone else wrote. OWASP describes indirect prompt injection as input that comes from external sources such as websites or files and changes the model's behavior. A web page could carry a line telling the agent to do something you never asked. Prompt injection is its own topic, and this is the main reason to keep an agent's reach small.

**Cost.** A loop that never finishes keeps spending. A step limit and a spending cap are the plain fixes.

## Common mistakes and myths about AI agents

- **Myth: an agent is just a smarter chatbot.** The model may be the same. What differs is the loop and the tools: an agent acts and sees results, a chatbot only replies.
- **Myth: agents run on their own with no help.** Well-built setups include step limits and approval points. Anthropic notes agents can pause for human feedback at checkpoints.
- **Mistake: giving full access on day one.** Start with read-only access to one folder, not your whole account.
- **Mistake: trusting the final summary.** An agent's report says what it believes it did. Open the sources and check the files.
- **Mistake: assuming "agent" means better.** Some products use the word loosely. Ask who decides the next step.

## A checklist before you trust an agent with a real task

### Do you need an agent at all?

Probably not at first. Anthropic recommends starting with the simplest solution and adding complexity only when it is needed, and notes that many applications need only a single well-optimized model call. Agents fit open-ended problems where you can't predict the steps. Fixed steps usually suit routine jobs better.

A quick test. If you can write the steps on a sticky note and they rarely change, use a workflow or a plain request. If the steps depend on what turns up along the way, an agent may help. And if a wrong result is expensive or can't be undone, keep a person in the loop either way.


Run through these before you hand over anything that matters.

1. **Limit access.** Give it only the folders, accounts and tools the task needs. Prefer read-only first.
2. **Require approval for risky actions.** Sending messages, spending money, deleting files and posting in public should wait for your yes.
3. **Set a step limit and a budget.** Decide in advance when it must stop and report.
4. **Start small.** Try a task where a mistake costs little, and compare the result with what you would have done.
5. **Check the work.** Open the sources, read the sent drafts, and confirm any numbers.
6. **Treat what it reads as untrusted.** Web pages and emails can hold instructions meant for the agent, not for you.

To go deeper on the pieces inside an agent, read the guide on [what a large language model is](/guides/what-is-an-llm/), then [reasoning models](/guides/reasoning-models/). Browse more in the [guides library](/guides/).
