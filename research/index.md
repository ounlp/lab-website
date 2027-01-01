---
title: Research
nav:
  order: 1
  tooltip: Published works
# publications dated before this year are rendered but hidden until a tag or
# search term is active (see _includes/citation.html and _scripts/search.js)
archive_before: 2024
---

# {% include icon.html icon="fa-solid fa-microscope" %}Research

<p class="research-thesis">How language models work with people, and with the physical world.</p>

<p class="research-lede">We study how humans and AI agents communicate and coordinate, how AI acquires and applies knowledge in science and engineering, and how people and AI together grow capabilities that neither has alone. The study of conversation is our core method.</p>

<div class="dirs">
  <div class="dir interaction">
    <div class="k">Interaction</div>
    <h3>Conversation among humans and AI agents</h3>
    <p>Discourse, common ground, and coordination within and across human and artificial agents, with attention to emergent and unintended behaviors.</p>
    <ul>
      <li>Beyond Supervised Clarification <span>· SIGDIAL 2026</span></li>
      <li>LLM-Powered Multi-Agent Attacks on Cooperative Spectrum Sensing <span>· ICCCN 2026</span></li>
    </ul>
  </div>
  <div class="dir capability">
    <div class="k">Capability</div>
    <h3>Language models and agents for science and engineering</h3>
    <p>Training, aligning, and interpreting models through interaction with simulators, scientific tools, and domain data in healthcare, hydrology, materials, and energy.</p>
    <ul>
      <li>A Multimodal LLM for Materials Science <span>· Nature Machine Intelligence 2026</span></li>
      <li>HydroAgent <span>· arXiv 2026</span></li>
    </ul>
  </div>
  <div class="dir intelligence">
    <div class="k">Intelligence</div>
    <h3>Human–AI collective intelligence</h3>
    <p>How humans and AI jointly reason, learn, adapt, and create knowledge in education, counseling, and scientific discovery.</p>
    <ul>
      <li>Towards Actionable Pedagogical Feedback <span>· EDM 2025</span></li>
      <li>LLMs in Mental Health: Scoping Review <span>· JMIR Mental Health 2026</span></li>
    </ul>
  </div>
</div>

{% include section.html %}

## Projects

What we are building and what we found, one card per project. Filter by direction.

{% include research-projects.html %}

{% include section.html %}

## Publications

{% assign _this_year = site.time | date: "%Y" %}
{% assign _n_year = 0 %}
{% for c in site.data.citations %}{% assign _cy = c.date | date: "%Y" %}{% if _cy == _this_year %}{% assign _n_year = _n_year | plus: 1 %}{% endif %}{% endfor %}
{% assign _last_year = _this_year | minus: 1 %}
{% assign _n_last = 0 %}
{% for c in site.data.citations %}{% assign _cy = c.date | date: "%Y" | plus: 0 %}{% if _cy == _last_year %}{% assign _n_last = _n_last | plus: 1 %}{% endif %}{% endfor %}
<div class="pub-stats">
  <div class="pub-stat"><b>{{ site.data.citations | size }}</b><span>publications</span></div>
  <div class="pub-stat"><b>{{ _n_last }}</b><span>in {{ _last_year }}</span></div>
  <div class="pub-stat"><b>{{ _n_year }}</b><span>in {{ _this_year }}</span></div>
  <div class="pub-stat"><b>{{ site.data.themes | size }}</b><span>research themes</span></div>
</div>

Explore by research theme:

{% include tags.html tags="Dialogue and Discourse, AI for Education, LLM Agents, AI for Science, Structured Prediction, Trustworthy AI" count=true %}

{% include search-box.html %}

{% include search-info.html %}

<p class="archive-note">Showing OUNLP publications since 2024. Select a theme or search to include earlier work.</p>

{% include list.html data="citations" component="citation" style="rich" %}
