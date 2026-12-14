# Hi, I'm Prashant Singh

**AI/ML Engineer | Computer Vision, Edge AI & Python Backend**

B.Tech in Electronics and Communication Engineering (2025). I build tested, containerised Python services and ML pipelines, and I've shipped computer vision on Raspberry Pi/Linux in industry. Open to **AI/ML, Computer Vision and Python roles**. Available immediately.

[Live portfolio](https://prashantsinghpns.github.io/) · [Printable résumé](https://prashantsinghpns.github.io/resume.html)

The portfolio includes searchable projects, category filters, and project details covering architecture, results, and source code.

## Tech stack

| Area | Tools |
|---|---|
| Languages | Python, SQL, C/C++ |
| Backend | FastAPI, Flask, REST APIs, PostgreSQL, SQLAlchemy, Alembic, JWT auth |
| Machine learning | scikit-learn, pandas, NumPy, Random Forest, gradient boosting, GroupKFold cross-validation |
| Computer vision and GenAI | OpenCV, YOLOv8, RAG (BM25 retrieval), IBM watsonx.ai API |
| Testing and DevOps | pytest, Docker, Docker Compose, GitHub Actions, Linux, Git |

## Featured projects

| Illustration | Project | What it shows | Stack |
|---|---|---|---|
| <img src="images/inventory.webp" alt="FastAPI stock requests and PostgreSQL row locking" width="210"> | [**Vehicle Parts Inventory API**](https://github.com/PrashantSinghpns/parts-inventory-api) | 30-endpoint REST API on 8 PostgreSQL tables. Transactional, row-locked stock updates with an audit log; JWT roles; 77 tests at 98% coverage, including a concurrency test | FastAPI, PostgreSQL, SQLAlchemy, Docker, GitHub Actions |
| <img src="images/rag.webp" alt="BM25 document retrieval and page-level evidence" width="210"> | [**RAG Document QA Service**](https://github.com/PrashantSinghpns/rag-document-qa-chatbot) | PDF question answering with page-level citations, served as a Flask REST API and a Gradio UI. 28 tests at 98% coverage; CI builds and queries the Docker image | Flask, Gunicorn, BM25, pypdf, Docker |
| <img src="images/turbofan.webp" alt="Turbofan sensors and Random Forest prediction" width="210"> | [**Turbofan Remaining Useful Life**](https://github.com/PrashantSinghpns/turbofan-rul-prediction) | Predictive maintenance on NASA C-MAPSS. Capped RUL labels and engine-grouped CV cut test RMSE from 31.25 to 18.25 cycles (R² 0.43 → 0.81) | scikit-learn, pandas, GitHub Actions |
| <img src="images/wildlife.webp" alt="YOLOv8 edge inference and MQTT telemetry" width="210"> | [**Edge AI Wildlife Surveillance**](https://github.com/PrashantSinghpns/edge-ai-wildlife-surveillance) | Camera → YOLOv8 → event policy → MQTT pipeline for Raspberry Pi, with tests and CI. The public repo is an independent reconstruction | Python, OpenCV, YOLOv8, MQTT, RTSP |
| <img src="images/glasses.webp" alt="Face matching, QR decoding, and speech" width="210"> | [**AI Assistive Vision Smart Glasses**](https://github.com/PrashantSinghpns/AI-Assistive-Vision-Smart-Glasses) | Academic team project using a camera for enrolled-face matching and QR decoding with spoken feedback | Raspberry Pi, OpenCV, dlib, PyZbar, eSpeak |

## Embedded firmware

| Illustration | Project | What it shows | Stack |
|---|---|---|---|
| <img src="images/stm32-drivers.png" alt="STM32 driver and HAL layers connect applications to GPIO, UART, I²C, SPI and ADC peripherals." width="210"> | [**STM32 Firmware Driver Pack**](https://github.com/PrashantSinghpns/STM32-Firmware-Driver-Pack) | Reusable Embedded C wrappers for GPIO, UART, I²C, SPI and ADC, with a separate circular DMA example. | STM32F4, C, STM32Cube HAL, ADC / DMA |
| <img src="images/esp32-motion.png" alt="A PIR sensor signals an ESP32 to activate an LED and buzzer and publish an optional MQTT event." width="210"> | [**ESP32 Motion Detection System**](https://github.com/PrashantSinghpns/ESP32-Motion-Detection-System) | PIR motion detection with a five-second LED and buzzer alert and optional MQTT event publishing. | ESP32, C++, FreeRTOS, MQTT |
| <img src="images/esp32-thermostat.png" alt="DHT22 feeds an ESP32, which controls a simulated relay, demand bar, LCD and buzzer." width="210"> | [**Smart Heater Control System**](https://github.com/PrashantSinghpns/Smart-heater-Control-System) | An ESP32 thermostat simulation with separate heating and cooling thresholds, an LCD, and fault alarms. | ESP32, C++, FreeRTOS, DHT22 |

Firmware builds and host tests pass in GitHub Actions. The thermostat is a simulation, and hardware validation for the motion detector and driver examples is pending.

## Preview locally

Clone this repository and open `index.html` in a browser. The site uses HTML, CSS, and JavaScript, so there is no build step. Project illustrations are bundled in `images/`.

## More work

- **Machine learning practice:** [Heart Disease (live Streamlit app)](https://github.com/PrashantSinghpns/heart-disease-prediction) · [Ford Price](https://github.com/PrashantSinghpns/ford-price-prediction) · [Insurance Cost](https://github.com/PrashantSinghpns/insurance-cost-regression) · [Titanic](https://github.com/PrashantSinghpns/titanic-survival-classification) · [Clustering](https://github.com/PrashantSinghpns/clustering-algorithms-showcase) · [PCA](https://github.com/PrashantSinghpns/pca-dimensionality-reduction). Each one has tests and CI.
- **QA and testing:** [Employee Benefits QA](https://github.com/PrashantSinghpns/employee-benefits-qa) (Flask + SQLite, 106 CI tests) · [OrangeHRM QA](https://github.com/PrashantSinghpns/orangehrm-qa) (manual cases and Selenium)

## Experience

**Embedded Software Engineer (Internship), Valiance Analytics Pvt Ltd, Noida** · Aug 2025 – Jan 2026

Integrated fine-tuned YOLOv8 models into Python/OpenCV pipelines for wildlife and intrusion detection on Raspberry Pi. Built RTSP camera workflows, tuned inference for low-memory devices, and supported field testing and deployment.

**Design Flow Intern, NIELIT, Noida** · Aug 2024 – Oct 2024

RTL-to-GDSII flows and static timing analysis with Verilog and EDA tools.

## Contact

[LinkedIn](https://www.linkedin.com/in/prashant-s-559a622b8) · [Email](mailto:prashantwrk82@gmail.com)
