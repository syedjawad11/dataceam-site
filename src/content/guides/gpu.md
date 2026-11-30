---
title: 'Why Does AI Use GPUs Instead of CPUs? A Simple Explanation'
seoTitle: 'Why Does AI Use GPUs Instead of CPUs?'
description: 'Why does AI use GPUs instead of CPUs? GPUs do thousands of simple sums at once, which is what AI needs. See the numbers and why memory matters too.'
topic: hardware
status: live
image: ../../assets/guides/gpu/cover.png
imageAlt: 'Cover card titled Why does AI use GPUs instead of CPUs, with a subtitle about thousands of simple sums done at once, and three small icons'
ogImage: /og/guides/gpu.png
theme: blueprint
primaryKeyword: 'why does ai use gpus'
keywords:
  - 'why does ai use gpus'
  - 'why does ai use gpus instead of cpus'
  - 'gpu vs cpu for ai'
  - 'why do ai models need gpus'
  - 'what is a gpu in ai'
  - 'gpu for ai training'
  - 'why are gpus good for machine learning'
takeaways:
  - 'AI uses GPUs because running a model is a huge pile of simple multiplications and additions that can be done at the same time. A GPU does thousands of them at once, while a CPU does far fewer.'
  - 'A rule of thumb from the research literature is about 2 operations per parameter for each token a model produces. A 7 billion parameter model therefore needs roughly 14 billion operations for every token.'
  - 'Raw math is only half the story. The chip must also fetch billions of numbers from memory, and for many everyday uses that fetching, not the math, sets the speed.'
  - 'Training a large model takes thousands of GPUs. Meta trained its 405 billion parameter Llama 3 model on up to 16,000 NVIDIA H100 GPUs. Using a finished model needs far fewer.'
  - 'Other AI chips, such as Google''s TPUs, use the same many-at-once idea. Cost, power use and chip supply all follow from how much of this hardware AI needs.'
faq:
  - q: 'Why do AI models need GPUs?'
    a: 'AI models spend almost all their time multiplying and adding huge grids of numbers, and those sums can be split into thousands of independent pieces. A GPU is built to run thousands of such pieces at the same time. A CPU is built to run a few varied tasks quickly one after another.'
  - q: 'Can AI run on a CPU?'
    a: 'Yes. A CPU does the same multiplications and additions, but only a handful at a time instead of thousands. Small models, short replies and light jobs can work fine on an ordinary computer''s CPU. The gap grows with model size, and training a large model on CPUs alone would take impractically long.'
  - q: 'What is the difference between a CPU and a GPU?'
    a: 'A CPU has a few powerful cores that handle many kinds of tasks flexibly. A GPU has far more simpler cores that all do the same kind of operation on lots of data at once. GPUs were first built to draw 3D graphics, which needs the same kind of mass repetition.'
  - q: 'What is a TPU?'
    a: 'A TPU, or Tensor Processing Unit, is a chip Google made for machine learning. At its heart is a grid of 128 by 128 small arithmetic cells that multiply numbers together in step. It uses the same many-at-once idea as a GPU, but it isn''t built for graphics, and Google says it suits programs that branch often poorly.'
  - q: 'How many GPUs does it take to train a large AI model?'
    a: 'It depends on the model. Meta reports training its 405 billion parameter Llama 3 model on up to 16,000 NVIDIA H100 GPUs. Smaller models need far fewer. Using a finished model needs fewer GPUs again, though the largest models still do not fit on one card.'
  - q: 'Why does AI use so much memory and power?'
    a: 'Every parameter must be stored and read, at about 2 bytes each in common formats, so a 70 billion parameter model needs around 140 GB for its weights alone. The chips that hold and process this data also draw a lot of electricity. Each H100 in Meta''s Llama 3 cluster is rated at 700 watts.'
sources:
  - title: 'NVIDIA: CUDA Programming Guide, Introduction'
    url: 'https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html'
    checked: 2026-11-30
  - title: 'NVIDIA Blog: CPU vs GPU? What''s the Difference?'
    url: 'https://blogs.nvidia.com/blog/whats-the-difference-between-a-cpu-and-a-gpu/'
    checked: 2026-11-30
  - title: 'IBM: What is a GPU?'
    url: 'https://www.ibm.com/think/topics/gpu'
    checked: 2026-11-30
  - title: 'AWS: GPU vs CPU, difference between processing units'
    url: 'https://aws.amazon.com/compare/the-difference-between-gpus-cpus/'
    checked: 2026-11-30
  - title: 'Kaplan et al. (2020): Scaling Laws for Neural Language Models'
    url: 'https://arxiv.org/abs/2001.08361'
    checked: 2026-11-30
  - title: 'Meta (2024): The Llama 3 Herd of Models'
    url: 'https://arxiv.org/abs/2407.21783'
    checked: 2026-11-30
  - title: 'NVIDIA: GPU Performance Background User''s Guide'
    url: 'https://docs.nvidia.com/deeplearning/performance/dl-performance-gpu-background/index.html'
    checked: 2026-11-30
  - title: 'Google Cloud: Introduction to Cloud TPU'
    url: 'https://docs.cloud.google.com/tpu/docs/intro-to-tpu'
    checked: 2026-11-30
  - title: 'Dao et al. (2022): FlashAttention'
    url: 'https://arxiv.org/abs/2205.14135'
    checked: 2026-11-30
  - title: 'Hugging Face: Optimizing LLMs for speed and memory'
    url: 'https://huggingface.co/docs/transformers/main/en/llm_tutorial_optimization'
    checked: 2026-11-30
pubDate: 2026-11-30
tracks:
  - ai-engineer
---
AI uses GPUs instead of CPUs because running an AI model is a gigantic pile of simple multiplications and additions, and a GPU (graphics processing unit) can do thousands of them at the same moment. A CPU (central processing unit) is built to do a few varied jobs very quickly, one after another. For AI's kind of work, many hands beat one brilliant hand.

You hear about this whenever the news covers chip shortages, data center power bills or the price of a new laptop with "AI" on the box. Knowing why a chip made for video games ended up running chatbots helps you make sense of all of it.

## How is a CPU different from a GPU?

A CPU has a few powerful cores, each able to handle almost any task. A GPU has a great many simpler cores that all do the same kind of operation on lots of data at once. A **core** is one small unit inside a chip that carries out instructions.

Picture a hall of clerks. The CPU is one senior accountant. She can do any job in the building: payroll, a tax form, a tricky exception. She does them one at a time, and she's fast. The GPU is a hall of a thousand junior clerks. None of them can handle the tricky exception, but each can add one column of figures, and all thousand do it at the same moment.

That picture matches how the makers describe the chips. NVIDIA's programming guide says a CPU is [built to run one sequence of steps as fast as possible](https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html), and can run a few tens of those sequences side by side. A GPU runs thousands side by side. Each one goes slower, but the chip gets far more work done per second in total. AWS adds that [GPU cores are individually less powerful than CPU cores](https://aws.amazon.com/compare/the-difference-between-gpus-cpus/).

GPUs started in graphics. [IBM notes that the first ones were built to speed up 3D graphics](https://www.ibm.com/think/topics/gpu). Drawing a scene means working out the color of millions of pixels, and each pixel is a small, similar sum. The same trick turned out to suit AI.

![Two columns comparing a CPU with a few big cores to a GPU with thousands of small cores, with a verdict at the bottom.](../../assets/guides/gpu/cpu-vs-gpu.png)

*The trade is single-job speed for total work done per second.*

| | CPU | GPU |
|---|---|---|
| Cores | A few powerful ones | Many simpler ones |
| Best at | Varied tasks, one after another | The same sum on lots of data at once |
| Typical job | Running your operating system and apps | Drawing graphics, training and running AI |
| Hall of clerks | One senior accountant | A thousand junior clerks |

> **In short:** A CPU is one expert who does everything in turn. A GPU is a crowd of simple workers who all do the same step together.

## Why does AI use GPUs instead of CPUs?

AI models are mostly multiplication and addition on big grids of numbers, and the pieces of those sums don't depend on each other. That's the perfect job for a crowd.

Take a **parameter**, one of the learned numbers inside a model (our guide on [AI model parameters](/guides/parameters/) explains them). When a chatbot reads your message, it multiplies your text, turned into numbers, by grids of parameters, layer after layer. The NVIDIA performance guide says [multiply-add is the most frequent operation in modern neural networks](https://docs.nvidia.com/deeplearning/performance/dl-performance-gpu-background/index.html), and that layers of this kind are naturally written as matrix multiplications. A **matrix** is just a grid of numbers.

Here is why a grid suits a crowd. To multiply two grids, you work out each cell of the answer separately. Cell one needs row one times column one. Cell two needs row one times column two. No cell waits for another. Give each cell to a different clerk, and the whole grid finishes in the time one cell takes.

NVIDIA has also added dedicated parts to its newer GPUs called Tensor Cores, which [speed up matrix multiply and accumulate operations](https://docs.nvidia.com/deeplearning/performance/dl-performance-gpu-background/index.html) for machine learning. So the chips have been bent further toward this one job.

Can AI run on a CPU? Yes. The sums are the same, and a CPU can do them. It just does far fewer at once, so it's slower, and the gap widens as models grow. Small models and light tasks can be fine on a CPU. Training a large model on CPUs alone would take impractically long.

The hall-of-clerks picture stops being accurate in one place. Real chips don't hire clerks who think for themselves. Each core follows instructions, and the work only speeds up if the job can be cut into matching pieces. A task full of "if this, then that" branches gives the crowd nothing to share.

![Hall of clerks matched with GPU parts: senior accountant and CPU, clerks and cores, columns of figures and grid cells, filing room and memory.](../../assets/guides/gpu/clerks-and-gpu.png)

*The clerk picture covers the math, and the filing room is where the next problem starts.*

## A worked example: the sums behind one word

A model produces text one token at a time, and each token costs roughly 2 operations per parameter. A **token** is the unit of text a model reads and writes, usually a word or a piece of one (see our guide on [tokens](/guides/tokens/)). That rule comes from the scaling-laws paper by Kaplan and colleagues, which estimates a forward pass, meaning one run of the model to get its next-token prediction, at [about 2N operations](https://arxiv.org/abs/2001.08361), where N is the number of parameters. It's an estimate, and it leaves out smaller terms.

Here are the numbers for a 7 billion parameter model, a small one by today's standards:

1. Parameters: 7 billion, or 7,000,000,000.
2. Operations per token: 2 × 7,000,000,000 = 14,000,000,000. That's 14 billion.
3. A reply of 200 tokens (roughly 150 words): 14,000,000,000 × 200 = 2,800,000,000,000. That's 2.8 trillion operations.
4. The same rule for a 405 billion parameter model: 2 × 405,000,000,000 = 810,000,000,000 per token.

Each operation is tiny, but there are billions per token and the answer needs hundreds of tokens. A crowd of cores that each do a sliver of the work, all at once, is what keeps the wait to seconds. Our guide on [large language models](/guides/what-is-an-llm/) covers how the model uses those numbers to pick each next word.

Training costs more per token. Kaplan's paper counts the backward pass, which adjusts the parameters, as [about twice the forward pass](https://arxiv.org/abs/2001.08361), giving about 6 operations per parameter per training token. Check it against Meta's numbers: Meta trained its 405 billion parameter [Llama 3 model on 15.6 trillion tokens using 3.8 × 10^25 operations](https://arxiv.org/abs/2407.21783). The rule gives 6 × 405 × 10^9 × 15.6 × 10^12 ≈ 3.79 × 10^25. It matches.

## Why does memory matter as much as math?

A GPU can only multiply numbers it has in hand, so the speed of fetching parameters from memory often limits the whole job. The math is fast. Moving the data is the slow part.

Back to the clerks. A thousand clerks are useless if the figures arrive through one narrow door. The filing room holds the parameters, and the hall can only work as fast as folders reach it. This is called being **memory limited**. When the arithmetic is the slow part instead, the job is **math limited**.

NVIDIA's guide gives an example. A layer processing one input at a time does about [1 operation per byte of memory it reads](https://docs.nvidia.com/deeplearning/performance/dl-performance-gpu-background/index.html) and is memory limited. Process 512 inputs together, and the same layer does about 315 operations per byte and becomes math limited. Our rule fits: each parameter takes 2 bytes when stored as a 16-bit number (a common size that keeps about three significant digits) and is used for 2 operations, which is about 1 operation per byte. So chatting with one model one reply at a time is often held back by memory speed. Data centers handle many users at once to keep the arithmetic busy.

Size matters too. As our guide on [AI model parameters](/guides/parameters/) shows, loading a model needs [roughly 2 GB per billion parameters](https://huggingface.co/docs/transformers/main/en/llm_tutorial_optimization) at 16-bit precision, according to Hugging Face. When they wrote the guide, the largest GPUs on the market offered 80 GB. Newer cards hold more, but big models still outgrow one card.

| Model size | Operations per token (about 2 per parameter) | Memory for weights (16-bit) |
|---|---|---|
| 7 billion | 14 billion | 14 GB |
| 70 billion | 140 billion | 140 GB |
| 405 billion | 810 billion | 810 GB |

![Bars showing memory for weights: 14 GB for 7 billion parameters, 140 GB for 70 billion, 810 GB for 405 billion, and a single H100 GPU at 80 GB.](../../assets/guides/gpu/memory-by-size.png)

*Even the 70 billion size doesn't fit on one 80 GB card, so big models are split across several.*

Meta's paper confirms the problem at the top end: in 16-bit format, [Llama 3 405B does not fit in the memory of one machine with eight H100 GPUs](https://arxiv.org/abs/2407.21783) (8 × 80 GB = 640 GB, less than 810 GB). Meta spread it across 16 GPUs on two machines.

Long text adds more. Attention is the step where the model compares each token with every other token. In one example from the Hugging Face guide, the standard way of doing it needs [about 50 MB for one working table at 1,000 tokens but 19 GB at 16,000 tokens](https://huggingface.co/docs/transformers/main/en/llm_tutorial_optimization). That's why long inputs are costly (see the guide on the [context window](/guides/context-window/)). The FlashAttention paper argues that speed [depends on how often data moves between levels of GPU memory](https://arxiv.org/abs/2205.14135), and its method cuts those trips.

> **In short:** Fast sums are not enough. The chip also needs a big, fast memory, and often that memory sets the speed.

## How many GPUs does it take to train a large model?

Training a large model takes thousands of GPUs working together for weeks. Using the finished model takes far fewer, because the model only runs forward and doesn't adjust itself.

Meta's Llama 3 paper is a rare case where the numbers are public. The 405 billion parameter model [was trained on up to 16,000 H100 GPUs](https://arxiv.org/abs/2407.21783), each with 80 GB of memory and a power rating of 700 watts. Meta describes one stretch of 54 days of that training run. Other companies often don't publish their setups, so there are few comparable figures.

Big clusters break. In those 54 days, the training job was interrupted 419 times unexpectedly, and about 78% of those were attributed to confirmed or suspected hardware problems. That's about one interruption every three hours (54 × 24 = 1,296 hours, divided by 419). Because the GPUs work in step, [a single GPU failure may require restarting the whole job](https://arxiv.org/abs/2407.21783). The team still kept more than 90% effective training time. Our guide on [how a model is trained](/guides/training/) explains what the machines are actually doing in all that time.

Using a model is lighter, though not light. A smaller model can fit on one card. At 16-bit precision on H100s, Meta spread Llama 3 405B across the 16 GPUs we saw above even just to answer questions. Squeezing the numbers into fewer bits can shrink the memory: Hugging Face shows [a 15-billion-parameter model fitting in about 9.5 GB at 4-bit precision](https://huggingface.co/docs/transformers/main/en/llm_tutorial_optimization), on cards that are accessible to many people, with some trade-offs in accuracy and sometimes speed.

## What is a TPU, and why do cost and power matter?

A TPU, short for Tensor Processing Unit, is a chip Google designed for machine learning. Google describes it as hardware [designed for the large matrix operations often found in machine learning](https://docs.cloud.google.com/tpu/docs/intro-to-tpu). It follows the same many-at-once idea as a GPU, but it's built for AI rather than graphics. Its matrix unit is described as a 128 × 128 systolic array, a grid of 16,384 small arithmetic cells that pass data to each other. Google says TPUs are a poor fit for programs that branch often or need high-precision arithmetic.

"AI chip" is the broad label for these chips. GPUs, TPUs and other designs all aim to do a lot of matrix math per second and per watt, and they differ in how general or how specialized they are.

Cost, power and supply follow from the size of the job. We can't give a price, because prices change often and differ by buyer, so check a vendor's current page. We can say what drives them:

- **Memory and size.** An H100 carries 80 GB of fast memory, and large models need many of them.
- **Power.** 16,000 GPUs at 700 watts each is 11,200,000 watts, or 11.2 megawatts, for the chips alone. That excludes servers, networking and cooling.
- **Supply.** Training the biggest models uses a lot of the same chips, so how many can be made and bought affects who can build what.

Treat the last point as an observation about the field, not a measured figure. Each part is a reason AI work is concentrated in large data centers.

## Common mistakes and myths about GPUs and AI

**"GPUs are smarter than CPUs."** They aren't. Each GPU core is simpler. The gain comes from doing the same step many times at once.

**"AI can't run without a GPU."** It can run on a CPU, only slower. A GPU is a speed and efficiency choice, not a requirement of the math.

**"More GPU math always means faster answers."** Often the memory speed decides. A chip with huge math power can still wait on data.

**"Only a GPU can do this."** TPUs and other chips follow the same idea. The key is many matching sums at once, not one brand.

**"A GPU is only for gaming."** Games were the first use. [NVIDIA calls graphics just the first of several killer apps](https://blogs.nvidia.com/blog/whats-the-difference-between-a-cpu-and-a-gpu/), with deep learning among the others. Keep in mind that this source is a GPU maker.

## Try it yourself, and where to go next

You can see the idea with a pencil. Take two small grids, say 3 × 3, and multiply them. Count the separate cells you fill in: nine. Notice that you could hand each cell to a different person without them ever talking. Now picture a grid of 4,000 × 4,000 cells. That's 16 million cells, which is where a crowd of clerks pays off.

Next time you read about a model, check its size. Multiply the billions of parameters by 2 to estimate the operations per token and the gigabytes of memory at 16-bit precision. If the memory figure is bigger than 80, the model won't fit on one 80 GB card like the H100 that Meta used for Llama 3. Some newer cards hold more, so check the card's own spec page.

For the ideas behind the numbers, read our guides on [AI model parameters](/guides/parameters/), [how a model is trained](/guides/training/) and [what a large language model is](/guides/what-is-an-llm/). Browse everything in the [guides library](/guides/).
