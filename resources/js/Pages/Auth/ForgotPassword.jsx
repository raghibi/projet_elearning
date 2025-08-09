import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Mot de passe oublié" />

            <h2 className="text-center text-3xl font-extrabold text-purple-700 mb-6">
                Réinitialiser le mot de passe
            </h2>

            <p className="mb-6 text-sm text-gray-600 text-center">
                Vous avez oublié votre mot de passe ? Pas de problème. Entrez votre adresse e-mail et nous vous enverrons un lien de réinitialisation.
            </p>

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600 text-center">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                        isFocused
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <PrimaryButton
                    className="w-full justify-center bg-yellow-400 text-purple-900 hover:bg-yellow-500"
                    disabled={processing}
                >
                    Envoyer le lien de réinitialisation
                </PrimaryButton>
            </form>
        </GuestLayout>
    );
}
