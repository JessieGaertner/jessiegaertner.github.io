---
layout: single
title: "Credentials"
permalink: /credentials/
author: Jessie Gaertner
author_profile: true
---

## Certifications

<div class="cert-grid">
{% for cert in site.data.credentials.certifications %}
<div class="cert-card">
  <img class="cert-card__badge" src="{{ cert.image }}" alt="{{ cert.name }} badge">
  <div class="cert-card__body">
    <p class="cert-card__name">{{ cert.name }}</p>
    <p class="cert-card__meta">{{ cert.issuer }}{% if cert.earned %} · {{ cert.earned }}{% endif %}</p>
    {% if cert.url %}<a class="cert-card__btn" href="{{ cert.url }}" target="_blank" rel="noopener">Verify on Credly ↗</a>{% endif %}
  </div>
</div>
{% endfor %}
</div>

<p class="cert-more">
  See my full list of certifications on
  <a href="https://www.linkedin.com/in/jessie-gaertner-292a3210a/details/certifications/" target="_blank" rel="noopener">LinkedIn ↗</a>
</p>

<style>
.cert-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 0.75rem;
  margin: 1rem 0 1.5rem;
}
.cert-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.8rem;
  background: #fff;
  border: 1px solid #e6e9ee;
  border-left: 4px solid #f9d423;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  transition: transform 0.15s, box-shadow 0.15s;
}
.cert-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}
.cert-card__badge {
  width: 56px;
  height: 56px;
  object-fit: contain;
  flex-shrink: 0;
}
.cert-card__body p { margin: 0; }
.cert-card__name {
  font-size: 0.85rem;
  font-weight: 700;
  line-height: 1.25;
  color: #1b3a5c;
}
.cert-card__meta {
  font-size: 0.75rem;
  color: #5a6470;
  margin: 0.15rem 0 0.4rem !important;
}
.cert-card__btn {
  display: inline-block;
  padding: 0.2rem 0.6rem;
  font-size: 0.7rem;
  font-weight: 700;
  color: #1b3a5c !important;
  background: #f9d423;
  border-radius: 4px;
  text-decoration: none !important;
}
.cert-card__btn:hover { background: #ffe066; }

.cert-more {
  font-size: 0.85rem;
  color: #5a6470;
  margin-top: 0.5rem;
}
.cert-more a {
  color: #1b3a5c;
  font-weight: 700;
}

</style>