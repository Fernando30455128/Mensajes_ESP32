# 📨 Mensajes Globales con ESP32 y MQTT

Este proyecto permite a tus amigos y usuarios enviar mensajes cortos (máximo 20 caracteres) desde cualquier lugar del mundo a un **ESP32**, que los recibe por **MQTT** y los muestra en pantalla. Ideal como tablón de mensajes personal, display interactivo o introducción a la mensajería IoT.

---

## 🚀 Características

- Comunicación por **MQTT** usando el broker público HiveMQ.
- Conexión Wi-Fi desde el ESP32 a Internet.
- Página web para enviar mensajes vía MQTT (usando JavaScript).
- Soporte para pantallas **OLED SSD1306** u otras compatibles.
- Sistema sin necesidad de reenvío de puertos en el router.

---

## 🧰 Tecnologías utilizadas

- ESP32 (programado con Arduino IDE)
- MQTT (PubSubClient para ESP32)
- HiveMQ como broker público
- HTML, CSS y JavaScript para la interfaz web
- Librerías: `Adafruit_SSD1306`, `Adafruit_GFX`, `PubSubClient`, `WiFi.h`

---

## 🛠️ Instalación y configuración

### 1. Requisitos

- ESP32
- Pantalla OLED (SSD1306, I2C)
- Arduino IDE con soporte para ESP32
- Conexión Wi-Fi
- Página web publicada (ej. GitHub Pages)

### 2. Código ESP32

Configura tu red y tu tópico MQTT en el sketch:

```cpp
const char* ssid = "TU_WIFI";
const char* password = "TU_PASSWORD";
const char* mqtt_server = "broker.hivemq.com";
const char* mqtt_topic_subscribe = "/mi_usuario/mensajes_esp32";