/* global Office */

Office.onReady(() => {});

const openDialog = () => Office.context.ui.displayDialogAsync('https://localhost:3000/dialog.html', {
    width: 40,
    height: 40,
    displayInIframe: true
})

Office.actions.associate("openDialog", openDialog);
