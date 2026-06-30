<p align="center">
<img src="assets/demo.gif" width="900">
</p>
# 🎵 RasaFlow
### Computational Visualization of Navarasa Dynamics in Indian Classical Music

<p align="center">

**An interactive research prototype inspired by the Indian Knowledge System (IKS) of Rasa Theory, exploring the temporal evolution of emotions in Indian Classical Music through synchronized computational visualization.**

</p>

---

## ✨ Overview

Indian Classical Music has never been viewed merely as a sequence of notes.

For centuries, Indian aesthetics has understood music as an evolving emotional journey, where every phrase contributes towards one or more **Navarasas**—the nine fundamental emotional states described in the *Natyashastra*.

While performers and listeners naturally experience these transitions, they are rarely represented computationally.

**RasaFlow** is an experimental visualization framework that attempts to bridge this gap by synchronizing timestamped emotional annotations with an audio performance, producing a real-time visual representation of the emotional narrative.

Rather than replacing traditional interpretation, this project aims to complement it through interactive computational visualization.

---

# 🎯 Research Motivation

The emotional progression within Indian Classical Music is traditionally communicated through performance practice and aesthetic understanding.

However,

- How can these emotional transitions be visualized computationally?
- Can a musical performance be interpreted as a continuously evolving emotional timeline?
- Can traditional Indian aesthetic knowledge be represented through modern computational tools?

This prototype explores one possible answer.

---

# ❓ Research Question

> **Can the temporal evolution of Navarasas within an Indian Classical Music performance be represented computationally in an intuitive and interactive manner?**

---

# 🧠 Methodology

The current prototype follows a simple but extensible data-driven pipeline.

```text
Indian Classical Music Recording
                │
                ▼
      Temporal Emotional Annotation
                │
                ▼
        CSV Timeline Dataset
                │
                ▼
    Audio Synchronization Engine
                │
                ▼
 Interactive Emotional Visualization
```

Instead of embedding emotion annotations directly inside the application, the visualization is driven entirely through an external CSV dataset.

This separation allows the visualization engine to remain independent from any specific musical composition.

---

# 📂 Repository Structure

```text
RasaFlow/
│
├── audio/
│   └── garaj_garaj.mp3
│
├── data/
│   └── rasa_timeline.csv
│
├── src/
│   ├── scripts/
│   │   ├── constants.js
│   │   ├── dom.js
│   │   ├── main.js
│   │   ├── rasa-visualizer.js
│   │   └── timeline-csv.js
│   │
│   └── styles/
│       └── main.css
│
├── index.html
└── README.md
```

---

# 📊 Data Format

The emotional timeline is stored externally in a CSV file.

```csv
start,end,emotion,description
0.0,10.0,SHRINGAR,Love & Romance
```

Each row represents

- playback start time
- playback end time
- dominant Navarasa
- contextual description

During playback, the visualization engine continuously compares the current timestamp against this dataset and updates the displayed emotional state in real time.

---

# 🌟 Features

- 🎵 Audio synchronized emotional visualization
- 📈 Real-time Navarasa progression
- 📂 External CSV-driven annotation pipeline
- ⚡ Lightweight browser-based implementation
- 🎨 Interactive visual interface
- 🧩 Modular JavaScript architecture
- 📖 Research-oriented project structure
- 🔄 Easily extensible to other musical performances

---

# 💡 Why Use a CSV?

Separating the emotional annotations from the visualization logic makes the project significantly more reusable.

To visualize another composition, only the CSV timeline needs to be replaced.

No modifications to the visualization engine are required.

This creates a clear separation between

- Data
- Visualization
- User Interface

making the framework scalable for future research.

---

# 🚀 Current Scope

### Implemented

- ✔ Audio playback synchronization
- ✔ Data-driven emotional timeline
- ✔ Interactive Navarasa visualization
- ✔ Modular frontend architecture
- ✔ External annotation loading

---

# 🔮 Future Directions

This repository represents the first stage of a broader computational framework.

Possible future extensions include

- Automatic Rasa annotation using Machine Learning
- Computational analysis of acoustic features
- Multi-raga comparative visualization
- Real-time annotation tools
- Educational platforms for Indian Classical Music
- Cognitive validation using EEG and neurophysiological studies
- Integration with computational musicology research

---

# 🛠 Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Web Audio API
- CSV-based temporal annotation

No external frameworks or libraries are required.

---

# ▶ Running the Project

Because the visualization loads the CSV dataset using `fetch()`, the project must be served through a local web server.

### Python

```bash
python3 -m http.server 8000
```

Open

```
http://localhost:8000
```

---

### VS Code

Install the **Live Server** extension and click **Go Live**.

---

### GitHub Pages

The project is completely static and can be deployed directly using **GitHub Pages** while preserving the existing directory structure.

---

# 🌏 Indian Knowledge Systems

The theoretical inspiration behind this project comes from the Indian aesthetic concept of **Rasa**, first articulated in the *Natyashastra*.

Rather than treating music as merely an arrangement of frequencies, the project views it as an evolving emotional experience, where musical expression unfolds through time.

This prototype explores how traditional Indian aesthetic philosophy can be represented through modern computational visualization while preserving the spirit of the original framework.

---

# 🎓 Research Vision

RasaFlow is not intended to be an emotion recognition system.

Instead, it serves as an exploratory computational framework for representing the emotional progression of Indian Classical Music.

By combining traditional Indian aesthetic theory with interactive visualization, this work aims to encourage future research at the intersection of

- Indian Knowledge Systems
- Computational Musicology
- Human-Computer Interaction
- Digital Humanities
- Music Information Retrieval

---

# 🤝 Contributing

Contributions, discussions, and suggestions are always welcome.

If you have ideas for improving the visualization, extending the annotation pipeline, or exploring computational representations of Indian Classical Music, feel free to open an issue or submit a pull request.

---

# ⭐ Acknowledgements

Inspired by

- Indian Classical Music
- The Navarasa framework of the *Natyashastra*
- Indian Knowledge Systems (IKS)
- Computational approaches to music visualization

---

<p align="center">

### *"Music is not merely heard—it is experienced, interpreted, and lived through emotion."*

**— RasaFlow**

</p>