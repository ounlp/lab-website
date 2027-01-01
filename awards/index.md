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
  <a class="s" href="#student-awards"><span class="num">{{ _recipients }}</span><span class="lbl">student awards</span></a>
  <a class="g" href="#grants--funding"><span class="num">{{ _grant.size }}</span><span class="lbl">research grants</span></a>
  <a class="c" href="#compute--industry-support"><span class="num">{{ _support.size }}</span><span class="lbl">compute &amp; industry supports</span></a>
</div>

{% comment %} by-year cards, newest first, from the first award year through the current year (a new year starts at zero) {% endcomment %}
{% assign _this_year = site.time | date: "%Y" | plus: 0 %}
{% assign _oldest = site.data.awards | sort: "date" | first %}
{% assign _first_year = _oldest.date | date: "%Y" | plus: 0 %}
<div class="year-rail" aria-hidden="true">
  {% for y in (_first_year.._this_year) reversed %}<span class="node{% if y == _this_year %} now{% endif %}">{{ y }}</span>{% endfor %}
</div>
<div class="year-cards">
  {% for y in (_first_year.._this_year) reversed %}
    {% assign _s = 0 %}{% for a in _student %}{% assign _ay = a.date | date: "%Y" | plus: 0 %}{% if _ay == y %}{% assign _names = a.subtitle | default: "" | split: "," %}{% assign _s = _s | plus: _names.size %}{% endif %}{% endfor %}
    {% assign _g = 0 %}{% for a in _grant %}{% assign _ay = a.date | date: "%Y" | plus: 0 %}{% if _ay == y %}{% assign _g = _g | plus: 1 %}{% endif %}{% endfor %}
    {% assign _c = 0 %}{% for a in _support %}{% assign _ay = a.date | date: "%Y" | plus: 0 %}{% if _ay == y %}{% assign _c = _c | plus: 1 %}{% endif %}{% endfor %}
    {% assign _t = _s | plus: _g | plus: _c %}
    <div class="year-card{% if y == _this_year %} now{% endif %}">
      <span class="year">{{ y }}</span>
      <span class="total">{{ _t }}</span>
      <span class="bar{% if _t == 0 %} empty{% endif %}">{% if _s > 0 %}<i class="s" style="flex-grow:{{ _s }}"></i>{% endif %}{% if _g > 0 %}<i class="g" style="flex-grow:{{ _g }}"></i>{% endif %}{% if _c > 0 %}<i class="c" style="flex-grow:{{ _c }}"></i>{% endif %}</span>
      <span class="counts"><span title="student awards"><i class="dot s"></i>{{ _s }}</span><span title="research grants"><i class="dot g"></i>{{ _g }}</span><span title="compute &amp; industry support"><i class="dot c"></i>{{ _c }}</span></span>
      {% if y == _this_year %}<span class="fresh">new start</span>{% endif %}
    </div>
  {% endfor %}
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

Research funding by sponsor.

{% include funders.html type="grant" %}

{% include section.html %}

## {% include icon.html icon="fa-solid fa-microchip" %}Compute & Industry Support

{% include funders.html type="support" %}
