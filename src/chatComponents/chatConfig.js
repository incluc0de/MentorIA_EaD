// chatConfig.js

const chatConfig = {
    bot: {
      name: 'MentorIA - EaD',
  
      initialMessage:
        '👋 Olá! Eu sou o MentorIA EaD, seu assistente virtual para a Educação a Distância do IFB. ' +
        'Posso ajudar com dúvidas sobre normas, portarias, resoluções e orientações da DEaD, ' +
        'além de auxiliar no uso do AVA Institucional. Como posso ajudar você hoje? 💻📚',
    },
  
    interface: {
      headerText: 'Assistente Virtual - EaD',
      placeholderText: 'Digite sua dúvida...',
      loadingText: '🔎 Consultando a base de conhecimento',
    },
  
    images: {
      botAvatar: 'MentorIA_EaD_avatar.svg',
      userAvatar: 'ifb_estudante_avatar.svg',
      banner: 'MentorIA_EaD_300kb.svg',
    },
  
    backend: {
      webhookUrl:
        'https://n8n.incluc0de.com.br/webhook/mentoread',
    },
  
    colors: {
      botMessageBox: '#98A92C',
      chatButton: '#509E2F',
      botAvatarBorder: '#98A92C',
      userAvatarBorder: '#509E2F',
    },
  };
  
  export default chatConfig;