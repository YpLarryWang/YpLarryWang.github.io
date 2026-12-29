#import "../config.typ": template, tufted
#show: template.with(
  title: "Yupei Wang",
  description: "Yupei Wang is a PhD student in Data Science at UC San Diego studying how training data and loss functions shape learned representations.",
)

// Local SVGs from Simple Icons 11.15.0.
#let profile-link(url, icon, label) = html.a(
  href: url, title: label, target: "_blank", rel: ("noopener", "noreferrer"),
  html.img(src: "assets/icons/" + icon + ".svg", alt: label, width: 24, height: 24),
)

#tufted.margin-note({
  html.span(class: "profile-photo")[
    #html.img(src: "imgs/yupei-wang.jpg", alt: "Yupei Wang", width: 667, height: 1000)
  ]
  html.span(class: "profile-contact")[
    #"yuw306 [at] ucsd [dot] edu"
    #html.span(class: "profile-links", {
      profile-link("https://scholar.google.com/citations?user=FgMlDCcAAAAJ", "googlescholar", "Google Scholar")
      profile-link("https://github.com/YpLarryWang", "github", "GitHub")
      profile-link("https://www.linkedin.com/in/yupei-wang-366799308/", "linkedin", "LinkedIn")
    })
  ]
})

= _Yupei Wang_

Yupei Wang is a PhD student in Data Science at UC San Diego, advised by #link("https://alexwarstadt.github.io/")[Alex Warstadt]. He has collaborated with #link("https://misha.belkin-wang.org/")[Mikhail Belkin] and #link("https://mallinar.xyz/")[Neil Mallinar]. He previously worked with #link("https://faculty.bnu.edu.cn/hurenfen/en/index.htm")[Renfen Hu] at Beijing Normal University.

He developed #link("https://arxiv.org/abs/2611.18933")[Concept Energy] (NeurIPS 2026), a measure that disentangles concept-specific learning signals in the next-token prediction loss. His earlier work in NLP for education includes a #link("https://aclanthology.org/2024.findings-emnlp.520/")[counterfactual framework] for testing how reliably LLMs follow human scoring rubrics and whether their judgments are self-consistent.

He is currently studying how training data and loss functions shape model representations, and how these dynamics can guide data selection and scheduling for sample-efficient pretraining.
