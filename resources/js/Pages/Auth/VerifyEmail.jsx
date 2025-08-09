import PrimaryButton from '@/Components/PrimaryButton';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    return (
        <GuestLayout>
            <Head title="Vérification de l'e-mail" />

            <h2 className="text-center text-3xl font-extrabold text-purple-700 mb-6">
                Vérifiez votre adresse e-mail
            </h2>

            <p className="mb-6 text-sm text-gray-600 text-center">
                Merci de vous être inscrit ! Avant de commencer, veuillez vérifier votre adresse e-mail en cliquant sur le lien que nous venons de vous envoyer. Si vous n'avez pas reçu l'e-mail, nous vous en renverrons un avec plaisir.
            </p>

            {status === 'verification-link-sent' && (
                <div className="mb-4 text-sm font-medium text-green-600 text-center">
                    Un nouveau lien de vérification a été envoyé à votre adresse e-mail.
                </div>
            )}

            <form onSubmit={submit} className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                <PrimaryButton
                    className="bg-yellow-400 text-purple-900 hover:bg-yellow-500"
                    disabled={processing}
                >
                    Renvoyer l'e-mail de vérification
                </PrimaryButton>

                <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    className="text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                >
                    Se déconnecter
                </Link>
            </form>
        </GuestLayout>
    );
}
