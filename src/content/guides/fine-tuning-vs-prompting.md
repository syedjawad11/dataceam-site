---
title: 'Fine-Tuning vs Prompt Engineering vs RAG: Which Do You Need?'
seoTitle: 'Fine-Tuning vs Prompt Engineering vs RAG'
description: 'Fine-tuning vs prompt engineering vs RAG: what each one changes, what it costs, and a simple guide to which to try first for your own use.'
topic: prompting-safety
status: live
image: ../../assets/guides/fine-tuning-vs-prompting/cover.png
imageAlt: 'Cover card titled Fine-Tuning vs Prompt Engineering vs RAG, with a subtitle about what each one changes and which to try first, and icons of a pencil, a book and a graduation cap'
ogImage: /og/guides/fine-tuning-vs-prompting.png
theme: daylight
primaryKeyword: 'fine-tuning vs prompt engineering'
keywords:
  - 'fine-tuning vs prompt engineering'
  - 'fine tuning vs prompt engineering vs rag'
  - 'fine tuning vs rag'
  - 'when to use fine tuning vs prompt engineering'
  - 'what is fine tuning in ai'
  - 'fine tuning or prompt engineering'
takeaways:
  - 'Prompt engineering changes the instructions and examples you send, RAG adds documents to each request, and fine-tuning trains the model itself. Only fine-tuning changes the model.'
  - 'Ask first whether the problem is behavior (tone, format, style) or knowledge (missing, private or out-of-date facts). Behavior points to prompts and fine-tuning, knowledge points to RAG.'
  - 'A sensible order is to write test questions, improve the prompt, add RAG if facts are wrong, and consider fine-tuning only if tone or format still will not hold.'
  - 'In a 2023 study, RAG consistently beat fine-tuning on plain text at adding knowledge to a model, so fine-tuning is an unreliable way to teach it new facts.'
  - 'Check what your provider offers today. OpenAI says its fine-tuning platform is closed to new users as of November 2026.'
faq:
  - q: 'What is the difference between fine-tuning, prompt engineering and RAG?'
    a: 'Prompt engineering rewrites the instructions and examples you send with each request. RAG, short for retrieval-augmented generation, looks up relevant documents and adds them to the request. Fine-tuning trains the model further on your examples, which changes its internal numbers. The first two leave the model as it was.'
  - q: 'Which should I try first, fine-tuning, prompting or RAG?'
    a: 'Start with the prompt. It is the cheapest and fastest to test, and OpenAI calls it the best place to start. If the answers contain wrong or missing facts, add RAG. If tone or format still will not hold after both, consider fine-tuning. Write a set of test questions before you begin so you can see what helps.'
  - q: 'Does fine-tuning teach a model new facts?'
    a: 'Not reliably. A 2023 study found that models struggled to learn new facts through fine-tuning on plain text, and that RAG did better both for new facts and for facts the model had seen before. Fine-tuning is better suited to shaping how a model writes than to adding what it knows.'
  - q: 'Is RAG better than fine-tuning?'
    a: 'For adding knowledge, usually yes, according to the research we cite here. But they solve different problems. RAG helps when the model lacks facts. Fine-tuning helps when the facts are fine but the tone, format or reasoning is inconsistent. In a test OpenAI describes, adding RAG to a fine-tuned model lowered the score.'
  - q: 'Can I combine prompting, RAG and fine-tuning?'
    a: 'Yes. They stack, and many real systems use more than one. A RAG system still needs a good prompt to tell the model how to use the documents. The cost is more moving parts to test and maintain, so add each layer only when your tests show it is needed.'
  - q: 'How do I know whether my approach is working?'
    a: 'Build a small test set before you change anything: real questions with the answers you want. OpenAI suggests 20 or more. Run the set after every change, and keep only changes that raise the score. Without a test set, a new prompt or model can feel better while quietly getting worse.'
sources:
  - title: 'OpenAI API docs: Optimizing LLM Accuracy'
    url: 'https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy/'
    checked: 2026-11-30
  - title: 'OpenAI API docs: Model optimization'
    url: 'https://developers.openai.com/api/docs/guides/model-optimization/'
    checked: 2026-11-30
  - title: 'Ovadia et al. 2023: Fine-Tuning or Retrieval? Comparing Knowledge Injection in LLMs'
    url: 'https://arxiv.org/abs/2312.05934'
    checked: 2026-11-30
  - title: 'Brown et al. 2020: Language Models are Few-Shot Learners'
    url: 'https://arxiv.org/abs/2005.14165'
    checked: 2026-11-30
  - title: 'Lewis et al. 2020: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks'
    url: 'https://arxiv.org/abs/2005.11401'
    checked: 2026-11-30
  - title: 'Hu et al. 2021: LoRA: Low-Rank Adaptation of Large Language Models'
    url: 'https://arxiv.org/abs/2106.09685'
    checked: 2026-11-30
  - title: 'Hugging Face: PEFT documentation'
    url: 'https://huggingface.co/docs/peft/index'
    checked: 2026-11-30
  - title: 'IBM: RAG vs. fine-tuning vs. prompt engineering'
    url: 'https://www.ibm.com/think/topics/rag-vs-fine-tuning-vs-prompt-engineering'
    checked: 2026-11-30
  - title: 'Claude docs: Prompt engineering overview'
    url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview'
    checked: 2026-11-30
pubDate: 2026-11-30
tracks:
  - ai-engineer
---
Fine-tuning vs prompt engineering vs RAG comes down to what you change. Prompt engineering changes the instructions and examples you send to the model. RAG, short for retrieval-augmented generation, adds relevant documents to each request. Fine-tuning trains the model further on your own examples, so the model itself changes. Prompting and RAG leave the model alone. Try them in that order, and move on only when your tests show a gap.

Say you run a small online shop and want an AI helper to draft replies to customers. The first drafts are polite but stiff, and one quotes a return window you stopped using last spring. Those are two different problems, and they have different fixes. Picking the wrong fix can waste weeks.

## How do fine-tuning, prompt engineering and RAG differ?

Prompt engineering is writing better instructions. RAG is handing the model the right pages to read. Fine-tuning is sending the model on a training course. Only the course changes the model.

Picture onboarding a new staff member. You can give them a written instruction sheet for the task. That is **prompt engineering**, which means rewriting the text you send, including instructions and sample answers. You can give them a reference binder to check when a question comes up. That is **RAG**, where a search step finds the relevant passages and adds them to the request (our guide on [what RAG is](/guides/rag/) covers how the search works).

Or you can send them on a training course so the habit is built in. That is **fine-tuning**, which means training an existing model further on examples of the inputs and outputs you want. [OpenAI's model optimization guide](https://developers.openai.com/api/docs/guides/model-optimization/) describes fine-tuning in just those terms.

![A table matching a new staff member to an AI model: a written instruction sheet is prompt engineering, a reference binder to check is RAG, a training course is fine-tuning, and the same person with new habits is a model that has itself been changed](../../assets/guides/fine-tuning-vs-prompting/new-hire-analogy.png)

*The first two rows leave the person, or the model, as they were. Only the third row changes them.*

The comparison has a limit. A person on a course also picks up new facts, but fine-tuning is an unreliable way to add facts (more on that below). And fine-tuning doesn't change the original: it makes a new, customized model from a base model, which stays as it was.

The inside of the model changes in fine-tuning because training adjusts its **parameters**, the billions of stored numbers that shape its output (see [what AI model parameters are](/guides/parameters/)). Prompting and RAG touch none of them. A model learns this way once at huge scale, as the guide on [how an AI model is trained](/guides/training/) explains. Fine-tuning is a smaller second round on top.

| | What it changes | Where your effort goes | Best for |
|---|---|---|---|
| Prompt engineering | The instructions and examples in each request | Writing and testing text | Most tasks, as a first try |
| RAG | The documents added to each request | Preparing documents and search | Missing, private or fresh facts |
| Fine-tuning | The model's parameters | Collecting examples and training | Consistent tone, format or style |

> **In short:** Prompts and RAG change what the model is shown. Fine-tuning changes the model.

## Fine-tuning vs prompt engineering: which should you try first?

Ask whether you have a behavior problem or a knowledge problem, then try the cheapest fix for that problem. Start with the prompt either way.

[OpenAI's accuracy guide](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy/) splits problems in two. A **knowledge problem** (it calls it context) means the model lacks facts, has out-of-date ones, or needs private information. A **behavior problem** means the output has the wrong tone, an inconsistent format or inconsistent reasoning. In the shop example, the stiff tone is behavior and the old return window is knowledge.

![Two columns: a behavior problem covers tone, format and style and points to a prompt with examples and then fine-tuning; a knowledge problem covers missing or stale facts, private documents and cited sources and points to RAG](../../assets/guides/fine-tuning-vs-prompting/behavior-or-knowledge.png)

*Extra documents will not fix a tone problem, and more training will not reliably fix a missing fact.*

Here is the order we suggest, which follows OpenAI's advice to start with prompt engineering for a baseline and then pick the method that fits the problem you see.

1. **Write test questions.** Collect real cases and the answers you want.
2. **Improve the prompt.** Write clear instructions and add a few example replies.
3. **Add RAG** if facts are wrong or missing.
4. **Consider fine-tuning** if tone or format still will not hold.

![Four steps: write test questions, improve the prompt, add RAG if facts are wrong, consider fine-tuning if tone or format still will not hold](../../assets/guides/fine-tuning-vs-prompting/decision-ladder.png)

*Stop at the first step that passes your tests.*

Why start with the prompt? It costs almost nothing to try, and it makes you say what a good answer looks like. OpenAI says prompt engineering "forces you to define what accuracy means" for your use. The original GPT-3 paper showed how far a prompt alone can go: the model learned tasks from a few examples placed in the text, with no change to the model ([Brown et al. 2020](https://arxiv.org/abs/2005.14165)). Anthropic's documentation also says to settle your success criteria and a way to test them before you start prompting ([Claude docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)).

OpenAI describes this as a matrix, not a strict ladder: you pull the lever that matches the problem. The order above is a good default because the cheapest lever comes first.

## A worked example: a reply helper for a small shop

This example is invented. The shop, the test set and the scores are made up to show the steps. The method follows the loop OpenAI describes: test, change one thing, test again.

Say the shop collects 20 real customer emails and writes the reply it wants for each. That is the **test set**. Then:

1. **Plain prompt.** "Reply to this customer email." The helper gets 11 of 20 replies acceptable. 11 divided by 20 is 55%.
2. **Better prompt.** The shop adds its tone rules ("friendly, two short paragraphs, sign off with the shop name") and three example replies. Now 16 of 20 are acceptable: 80%. The tone problem is mostly gone, with no change to the model.
3. **Look at the 4 failures.** Three quote the wrong return window. That is a knowledge problem, not a tone problem.
4. **Add RAG.** The current return policy is stored as a document, and the right section is pasted into each request. Now 19 of 20 are acceptable: 95%.
5. **Check what is left.** One reply still has the wrong format for order numbers. The shop could keep tweaking the prompt, or collect a few dozen good examples and consider fine-tuning. At 1 failure in 20, it might reasonably stop.

The point is the sequence. Each step fixed the problem the tests showed. Fine-tuning would have been a slow, costly answer to a prompt problem and a policy-document problem.

> **In short:** Let the failures tell you which fix to use. Don't pick the fix first.

## Does fine-tuning teach a model new facts, and is RAG better?

Not reliably, and for adding knowledge RAG usually does better. Fine-tuning is better at shaping how a model writes than at filling in what it knows.

One clear test is a 2023 paper by Oded Ovadia and colleagues. They compared fine-tuning on plain text with RAG as ways of adding knowledge to a model, across several topics. Fine-tuning gave some gains, but RAG "consistently outperforms it," both for facts the model might have seen in training and for entirely new ones. They also found that models struggled to learn new facts through unsupervised fine-tuning (training on plain text rather than on question-and-answer examples), and that showing many different phrasings of the same fact may help ([Ovadia et al. 2023](https://arxiv.org/abs/2312.05934)).

It is one study on one set of tests, so treat it as strong evidence, not a law.

There is also a practical reason. Facts change. A document in a RAG index can be edited in minutes. A fact baked into a model by training can only be changed by training again. The RAG idea comes from [Lewis et al. 2020](https://arxiv.org/abs/2005.11401), who joined a model's memory to a searchable index of text.

RAG is not always the winner, though. [OpenAI's accuracy guide](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy/) describes a test on correcting errors in Icelandic sentences, scored with BLEU, a 0 to 100 measure of how close the output is to the correct text (higher is better). GPT-4 fine-tuned on 1,000 examples scored 87, against 70 for GPT-4 with three examples in its prompt. Adding RAG on top lowered it to 83, which OpenAI explains as extra context adding noise to a task that was about behavior. Different problem, different answer.

## When is fine-tuning worth the effort?

Fine-tuning is worth it when a prompt with examples still can't make tone, format or style hold steady, and you have good examples to train on. OpenAI also lists cheaper prompts as a reason: a tuned model needs fewer instructions in each request, which lowers costs, since you pay per [token](/guides/tokens/) (a small chunk of text), and cuts delay.

[OpenAI's accuracy guide](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy/) suggests starting small, around 50 or more quality examples, then testing before you scale up. The examples should look like what the model will see in real use. Mismatched examples are a common pitfall.

The Icelandic test shows both sides. Three examples in the prompt raised GPT-4 from 62 to 70. A smaller model, GPT-3.5 Turbo, fine-tuned on 1,000 examples, scored 78 and beat that prompted GPT-4 by 8 points (78 minus 70). So fine-tuning can let a smaller, cheaper model match a larger one on a narrow job. These are [OpenAI's numbers](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy/) on one task.

Availability may change, so check what your provider offers today. As of November 30, 2026, [OpenAI's model optimization page](https://developers.openai.com/api/docs/guides/model-optimization/) says it is winding down its fine-tuning platform: it is no longer open to new users, and existing users can create training jobs for the coming months. Models already fine-tuned stay available until their base models are deprecated (retired). Other providers and open models have their own options, so look at the current documentation before you plan around fine-tuning.

## How much does each approach cost, and how do you know it works?

In relative terms, prompting costs least, RAG sits in the middle and fine-tuning costs most. IBM's comparison calls prompt engineering the least time-consuming and resource-intensive of the three and fine-tuning arguably the most demanding ([IBM](https://www.ibm.com/think/topics/rag-vs-fine-tuning-vs-prompt-engineering)). We give no price figures because they change often and differ by provider.

| Approach | Relative cost | What you pay for |
|---|---|---|
| Prompt engineering | Lowest | Your time, plus the extra text sent with each request |
| RAG | Middle | Preparing documents, running a search step, and keeping the documents current |
| Fine-tuning | Highest | Collecting examples, a training run, and retraining when needs change |

Fine-tuning has a cheaper form. A method called LoRA trains a small add-on instead of the whole model. Its authors report about 10,000 times fewer trainable parameters and about 3 times less GPU memory (the memory on the graphics chips that run the training) than fully fine-tuning GPT-3 175B ([Hu et al. 2021](https://arxiv.org/abs/2106.09685)). Hugging Face's PEFT library collects methods of this kind, which fine-tune only a small number of extra parameters ([Hugging Face PEFT](https://huggingface.co/docs/peft/index)). Hugging Face says this makes it possible to train large models on consumer hardware, if you use an open model, meaning one whose files you can download.

To check that any approach works, use your test set. OpenAI suggests 20 or more questions with the answers you want. Run it after each change and keep a change only if the score rises. For fine-tuning, keep some examples out of training, a hold-out set, so you can spot a model that has only memorized its lessons. Anthropic's documentation likewise says to define success criteria and a way to test them first. For RAG, check two things separately: did the search find the right passage, and did the model use it well?

## Can you combine all three?

Yes. They stack, and IBM says they are "not mutually exclusive and are often combined." A RAG system still needs a good prompt to tell the model how to use the documents it is given.

OpenAI's guide notes the price of stacking: RAG means tuning both the search and the model's behavior, and fine-tuning means managing datasets and retraining. Both add complexity and a risk that one change breaks another. Its main advice is to "squeeze as much accuracy out of basic methods as you can" before reaching for RAG or fine-tuning.

Two cautions. Long prompts full of retrieved text can bury the important part (see [what a context window is](/guides/context-window/)). And retrieved documents can carry hidden instructions, which is why [prompt injection](/guides/prompt-injection/) matters for any RAG system.

## Common mistakes and myths

- **"Fine-tuning teaches the model our documents."** Research suggests it does this poorly. Use RAG for facts.
- **"We should fine-tune first, because it is the serious option."** It is the slowest and most costly to test. A prompt with examples often gets most of the way.
- **"RAG fixes tone."** It adds facts to the request, not style. A tone problem needs better instructions, examples or fine-tuning.
- **"More layers are always better."** The Icelandic test shows RAG on top of fine-tuning lowering the score.
- **"We can judge by feel."** Without a test set, a change that looks better on three examples can be worse overall.

## What to try this week

Pick one task you use AI for, such as drafting emails, summarizing notes or answering questions about a document. Collect 20 real examples and write down what a good answer looks like for each. Run your current prompt over all 20 and count the good ones.

Then change one thing at a time, in the order above, and count again. When a failure appears, name it: is it tone or format (behavior), or a wrong or missing fact (knowledge)? That label tells you which section of this guide to reread.

For the pieces behind this, read [how retrieval finds passages with embeddings](/guides/embeddings/), [what a large language model is](/guides/what-is-an-llm/) and the other [guides on prompting and safety](/guides/topic/prompting-safety/). All our articles are listed on the [guides page](/guides/).
