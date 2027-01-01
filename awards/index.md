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

{% comment %} by-year breakdown, from the first award year through the current year (a new year starts at zero) {% endcomment %}
{% assign _this_year = site.time | date: "%Y" | plus: 0 %}
{% assign _oldest = site.data.awards | sort: "date" | first %}
{% assign _first_year = _oldest.date | date: "%Y" | plus: 0 %}
<table class="award-years">
  <thead>
    <tr>
      <th></th>
      {% for y in (_first_year.._this_year) %}<th{% if y == _this_year %} class="now"{% endif %}>{{ y }}{% if y == _this_year %}<span class="tag">new start</span>{% endif %}</th>{% endfor %}
    </tr>
  </thead>
  <tbody>
    <tr>
      <th>Student awards</th>
      {% for y in (_first_year.._this_year) %}{% assign _n = 0 %}{% for a in _student %}{% assign _ay = a.date | date: "%Y" | plus: 0 %}{% if _ay == y %}{% assign _names = a.subtitle | default: "" | split: "," %}{% assign _n = _n | plus: _names.size %}{% endif %}{% endfor %}<td>{{ _n }}</td>{% endfor %}
    </tr>
    <tr>
      <th>Research grants</th>
      {% for y in (_first_year.._this_year) %}{% assign _n = 0 %}{% for a in _grant %}{% assign _ay = a.date | date: "%Y" | plus: 0 %}{% if _ay == y %}{% assign _n = _n | plus: 1 %}{% endif %}{% endfor %}<td>{{ _n }}</td>{% endfor %}
    </tr>
    <tr>
      <th>Compute &amp; industry support</th>
      {% for y in (_first_year.._this_year) %}{% assign _n = 0 %}{% for a in _support %}{% assign _ay = a.date | date: "%Y" | plus: 0 %}{% if _ay == y %}{% assign _n = _n | plus: 1 %}{% endif %}{% endfor %}<td>{{ _n }}</td>{% endfor %}
    </tr>
  </tbody>
</table>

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

Research funding by sponsor.

{% include funders.html type="grant" %}

{% include section.html %}

## {% include icon.html icon="fa-solid fa-microchip" %}Compute & Industry Support

{% include funders.html type="support" %}
