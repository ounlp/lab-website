---
title: Awards
nav:
  order: 2
  tooltip: Honors, grants, and support
---

# {% include icon.html icon="fa-solid fa-trophy" %}Awards

Honors earned by our students, grants that fund our research, and the computing and
industry support that makes it possible.

{% assign _student = site.data.awards | where: "type", "student" %}
{% assign _grant = site.data.awards | where: "type", "grant" %}
{% assign _support = site.data.awards | where: "type", "support" %}
{% comment %} student awards are counted per recipient: the subtitle lists names separated by commas {% endcomment %}
{% assign _recipients = 0 %}
{% for a in _student %}
  {% assign _names = a.subtitle | default: "" | split: "," %}
  {% assign _recipients = _recipients | plus: _names.size %}
{% endfor %}
<div class="award-stats">
  <a href="#student-awards"><span class="num">{{ _recipients }}</span><span class="lbl">student awards</span></a>
  <a href="#grants--funding"><span class="num">{{ _grant.size }}</span><span class="lbl">research grants</span></a>
  <a href="#compute--industry-support"><span class="num">{{ _support.size }}</span><span class="lbl">compute &amp; industry supports</span></a>
</div>

{%
  include button.html
  link="awards/#student-awards"
  text="Student Awards"
  tooltip="Jump to student awards"
  icon="fa-solid fa-medal"
  style="bare"
%}
{%
  include button.html
  link="awards/#grants--funding"
  text="Grants & Funding"
  tooltip="Jump to grants and funding"
  icon="fa-solid fa-landmark"
  style="bare"
%}
{%
  include button.html
  link="awards/#compute--industry-support"
  text="Compute & Industry Support"
  tooltip="Jump to compute and industry support"
  icon="fa-solid fa-microchip"
  style="bare"
%}

{% include section.html %}

## {% include icon.html icon="fa-solid fa-medal" %}Student Awards

{% include list.html data="awards" component="award" filter="type == 'student'" %}

{% include section.html %}

## {% include icon.html icon="fa-solid fa-landmark" %}Grants & Funding

Research funding by sponsor. Not every grant is listed here; project details are shared on request.

{% include funders.html type="grant" %}

{% include section.html %}

## {% include icon.html icon="fa-solid fa-microchip" %}Compute & Industry Support

{% include funders.html type="support" %}
