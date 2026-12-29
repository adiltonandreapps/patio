/* Pátio - começa o app. */
comecar();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () { console.info('Sem modo aplicativo'); });
