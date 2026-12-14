const projectArtwork = {
  'parts-inventory-api': ['inventory.webp', 'Two stock requests compete for the last part while PostgreSQL locks the inventory row.'],
  'rag-document-qa-chatbot': ['rag.webp', 'BM25 ranks PDF excerpts and retrieves the nine-day loan period from page one.'],
  'edge-ai-wildlife-surveillance': ['wildlife.webp', 'A Raspberry Pi processes a wildlife camera feed and publishes detection events and device health over MQTT.'],
  'turbofan-rul-prediction': ['turbofan.webp', 'A Random Forest estimates remaining operating cycles from turbofan sensor history.'],
  'AI-Assistive-Vision-Smart-Glasses': ['glasses.webp', 'Camera-equipped glasses use face matching and QR decoding to produce spoken feedback.'],
  'Smart-heater-Control-System': ["esp32-thermostat.png", "DHT22 feeds an ESP32, which controls a simulated relay, demand bar, LCD and buzzer."],
  'ESP32-Motion-Detection-System': ["esp32-motion.png", "A PIR sensor signals an ESP32 to activate an LED and buzzer and publish an optional MQTT event."],
  'STM32-Firmware-Driver-Pack': ["stm32-drivers.png", "STM32 driver and HAL layers connect applications to GPIO, UART, I²C, SPI and ADC peripherals."]
}

function projectImage(project, variant) {
  const artwork = projectArtwork[project.r]
  if (!artwork) return ''
  const [filename, description] = artwork
  const alt = variant === 'thumbnail' ? '' : description
  return '<img class="project-artwork ' + variant + '" src="images/' + filename
    + '" alt="' + alt + '" width="1672" height="941" loading="lazy" decoding="async">'
}
