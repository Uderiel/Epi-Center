# Weekend setup for independent game development AI

Saved for weekend setup on 3 December 2026. Recommended route: run OpenCode on your own computer, connect local Qwen3-Coder for game development and Dolphin for adult-fiction drafting through Ollama, and access the workspace from your phone. This configuration requires no OpenAI account, API or subscription. Exact performance and model compatibility must be checked on your hardware.

# Components and responsibilities

- [OpenCode](https://opencode.ai/) provides the project workspace, file edits, terminal commands and test execution, plus phone and browser access.
- [Ollama](https://ollama.com/) runs downloaded models locally. Disable cloud features for local-only inference.
- [Qwen3-Coder 30B A3B Instruct](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) is the proposed coding model. Larger variants require substantially more hardware.
- [Dolphin Mistral Nemo 12B](https://huggingface.co/dphn/dolphin-2.9.3-mistral-nemo-12b) is the proposed adult-writing model. Its publisher calls it uncensored. It is not established here as a reliable coding/tool-use model.
- [Aider](https://aider.chat/docs/llms/ollama.html) is an alternative coding interface; it is not an additional required component when using OpenCode.

# Weekend setup sequence

1. Check laptop operating system, memory, GPU and storage before purchasing hardware. A 48–64GB memory configuration is a practical starting point to assess for compressed models, not a performance guarantee.
2. Install Ollama from its official site, disable cloud features, and download compatible quantized coding and writing models.
3. Install OpenCode and connect it to the local Ollama server. Confirm which models support tools; use the coding model for editing/testing and the writing model for prose.
4. Start with a separate copy of the complete game project. Configure the existing test commands and project instructions.
5. Enable authenticated phone access using the documented OpenCode remote connection or a private VPN. Keep the host computer running. Continuous hands-free voice was not verified.
6. Ask the replacement to reproduce one known defect, repair it, run relevant and regression checks, and show the actual change before permitting a wider audit.

# Complete game handover

GitHub alone contains only committed and pushed work. Transfer unpublished local changes, approved design decisions, current instructions, bug reports, test scripts, retained AI failures and verification records too. This conversation is not automatically inherited. Configure credentials separately and privately; do not put secrets or personal saves into the handover.

An independent audit should compare actual behavior against the owner’s rules, inspect the AI input/context/action/output pipeline, and check persistence, payments, navigation and menus. Existing tests are evidence to challenge, not proof that the implementation is correct. No model can guarantee finding every defect.

# Cost planning

The required software and the two named downloadable models have no mandatory licence or subscription fees for this self-hosted configuration. Local inference has no provider per-token charge. A planning estimate discussed was approximately US$3,500 for a suitable new laptop and roughly US$10–$20 a month in additional operating electricity; this is not a measured market average or a full installation quote. It assumes existing internet and self-setup. Keep an already capable laptop instead of buying another. Paid installation, optional hosting, mobile-app purchases and unusually heavy usage are additional and were not priced.

# ZeroTraceGPT assessment

[ZeroTraceGPT](https://zerotracegpt.com/products/zerotracegpt-2-0) advertises offline uncensored writing and coding. Its [terms](https://zerotracegpt.com/policies/terms-of-service) describe advisory services rather than selling or licensing AI tools, and its [privacy policy](https://zerotracegpt.com/pages/privacy-policy) says it does not operate AI software. Obtain the exact included model names, licence terms and a demonstration of editing an existing repository and running its tests before treating it as a complete development replacement. These inconsistent published descriptions are unresolved; no fraud determination is made.

# Official setup references

- [OpenCode phone and desktop product](https://opencode.ai/product)
- [OpenCode browser and remote access](https://opencode.ai/docs/web/)
- [OpenCode local models](https://opencode.ai/docs/models/)
- [OpenCode file and terminal tools](https://opencode.ai/docs/tools/)
- [Ollama local-only configuration](https://docs.ollama.com/faq)
- [Qwen3-Coder project](https://github.com/QwenLM/Qwen3-Coder)
- [Dolphin model card](https://huggingface.co/dphn/dolphin-2.9.3-mistral-nemo-12b)

Installing a development assistant does not replace the game’s runtime dialogue integration. Cydonia or another runtime model still needs the game’s natural-language interpreter, native action checks, grounded character context and correct reply delivery.
