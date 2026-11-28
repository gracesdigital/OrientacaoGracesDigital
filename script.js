
const WHATSAPP_NUMBER = "5511916788446";
const message = "Olá! Fiz a compra de um serviço da Graces Digital e gostaria de alinhar os detalhes do meu projeto.";
const button = document.getElementById("whatsappButton");

button.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
document.getElementById("year").textContent = new Date().getFullYear();
