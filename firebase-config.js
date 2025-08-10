// Configurações do Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAcQEFe2t_BnSGUvIoEnbzUPpkJrvQD4aw",
    authDomain: "curriculo-sre.firebaseapp.com",
    projectId: "curriculo-sre",
    storageBucket: "curriculo-sre.firebasestorage.app",
    messagingSenderId: "50109698643",
    appId: "1:50109698643:web:70339220e2099df87b2ca6"
};

// Exportar configuração para uso em outros arquivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = firebaseConfig;
} else {
    window.firebaseConfig = firebaseConfig;
} 