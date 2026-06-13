import { getPublicApiBaseUrl } from 'src/config/public-api';
import { useAuth } from 'src/auth/context';

export function HomePageContent() {
  const { user } = useAuth();
  const apiBaseUrl = getPublicApiBaseUrl();

  return (
    <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-10">
      <div className="w-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">Base Web App</h1>
        <p className="mt-2 text-sm text-slate-600">
          Feature modules were removed. This screen is the starter shell for new
          development.
        </p>

        <dl className="mt-6 grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
          <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3">
            <dt className="text-slate-500">Signed in user</dt>
            <dd className="break-all font-medium text-slate-900">
              {user?.username ?? 'Unknown'}
            </dd>
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3">
            <dt className="text-slate-500">Role</dt>
            <dd className="font-medium text-slate-900">{user?.role ?? 'unknown'}</dd>
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3">
            <dt className="text-slate-500">Backend URL</dt>
            <dd className="break-all font-medium text-slate-900">{apiBaseUrl}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
          <a
            href={`${apiBaseUrl}/health`}
            className="inline-flex justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            API health
          </a>
          <a
            href={`${apiBaseUrl}/documentation`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Swagger docs
          </a>
        </div>
      </div>
    </section>
  );
}
