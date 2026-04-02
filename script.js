 // --- Configuración MQTT para la página web ---
 const MQTT_BROKER_HOST = "broker.hivemq.com";
 const MQTT_BROKER_PORT = 8000; // Puerto para WebSockets (necesario para el navegador)
 const MQTT_TOPIC_PUBLISH = "/muro_ozkar/mensajes_esp32"; // ¡CAMBIA ESTO! Debe ser el mismo que en el ESP32
 const CLIENT_ID = "web_client_" + Math.random().toString(16).substr(2, 8); // ID único para cada cliente web

 let client; // Variable para el cliente MQTT

 function initMQTT() {
     // Inicializa el cliente Paho MQTT
     client = new Paho.MQTT.Client(MQTT_BROKER_HOST, Number(MQTT_BROKER_PORT), CLIENT_ID);

     // Define las funciones de callback
     client.onConnectionLost = onConnectionLost;
     client.onMessageArrived = onMessageArrived; // Aunque no suscribimos, es bueno tenerla

     // Conecta al broker
     client.connect({
         onSuccess: onConnect,
         onFailure: onFailure
     });
 }

 function onConnect() {
     document.getElementById('status').innerText = 'Conectado al servidor de mensajes.';
     console.log("Conectado a MQTT Broker!");
 }

 function onFailure(responseObject) {
     document.getElementById('status').innerText = 'Error de conexión: ' + responseObject.errorMessage;
     console.log("Fallo de conexión: " + responseObject.errorMessage);
     setTimeout(initMQTT, 5000); // Intenta reconectar después de 5 segundos
 }

 function onConnectionLost(responseObject) {
     if (responseObject.errorCode !== 0) {
         document.getElementById('status').innerText = 'Conexión perdida: ' + responseObject.errorMessage + '. Reintentando...';
         console.log("Conexión perdida: " + responseObject.errorMessage);
         setTimeout(initMQTT, 5000); // Intenta reconectar
     }
 }

 function onMessageArrived(message) {
     // Este cliente no se suscribe, pero esta función es parte del boilerplate
     console.log("Mensaje recibido: " + message.payloadString);
 }

 function publishMessage() {
     const messageInput = document.getElementById('messageInput');
     let messageText = messageInput.value.trim(); // Eliminar espacios en blanco al inicio/final

     if (messageText.length === 0) {
         document.getElementById('status').innerText = 'Por favor, escribe un mensaje.';
         return;
     }
     if (messageText.length > 20) {
         messageText = messageText.substring(0, 20); // Recortar si excede los 20 caracteres
     }

     if (client && client.isConnected()) {
         const message = new Paho.MQTT.Message(messageText);
         message.destinationName = MQTT_TOPIC_PUBLISH;
         client.send(message);
         document.getElementById('status').innerText = 'Mensaje enviado: "' + messageText + '"';
         messageInput.value = ''; // Limpiar el campo de texto
     } else {
         document.getElementById('status').innerText = 'No conectado al servidor de mensajes. Intentando conectar...';
         initMQTT(); // Intenta conectar si no lo está
     }
 }

 // Inicializa el cliente MQTT cuando la página se carga
 window.onload = initMQTT;