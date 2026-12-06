// Gestion de la demande de suppression du compte membre.
document.addEventListener('DOMContentLoaded', async () => {
    const button = document.getElementById('requestAccountDeletion');
    const message = document.getElementById('accountDeletionMessage');

    if (!button || !message) return;

    const client = window.supabaseClient;

    if (!client) {
        message.textContent = "Le service de connexion est indisponible.";
        button.disabled = true;
        return;
    }

    const { data, error } = await client.auth.getUser();

    if (error || !data?.user) {
        message.textContent = "Connectez-vous pour accéder à cette fonctionnalité.";
        button.disabled = true;
        return;
    }

    button.addEventListener('click', async () => {
        const confirmed = window.confirm(
            "La suppression du compte est définitive et irréversible. " +
            "Voulez-vous continuer ?"
        );

        if (!confirmed) return;

        const phrase = window.prompt(
            'Pour confirmer votre demande, saisissez exactement : SUPPRIMER MON COMPTE'
        );

        if (phrase !== 'SUPPRIMER MON COMPTE') {
            message.textContent = "Confirmation incorrecte. Aucune demande envoyée.";
            return;
        }

        button.disabled = true;
        message.textContent = "Vérification sécurisée de votre demande...";

        try {
            const { data: result, error: requestError } =
                await client.functions.invoke('delete-account', {
                    method: 'POST',
                    body: { confirmation: 'SUPPRIMER MON COMPTE' }
                });

            if (requestError) throw requestError;

            if (!result?.ok || result?.deletion_enabled !== true) {
                throw new Error(
                    result?.error || "La suppression n'est pas encore activée."
                );
            }

            message.textContent =
                "La demande a été traitée. Vous allez être déconnecté.";

            await client.auth.signOut();
            window.location.href = 'index.html';

        } catch (err) {
            console.error("Demande de suppression :", err);
            message.textContent =
                err.message ||
                "La suppression n'est pas encore disponible. Aucune suppression n'a été effectuée.";
            button.disabled = false;
        }
    });
});
