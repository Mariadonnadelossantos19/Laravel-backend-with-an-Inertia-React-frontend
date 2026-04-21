import { type SharedData } from '@/types';
import { FadeInSection, HoverLiftCard, StaggerGroup } from '@/components/ui/motion';
import { Head, Link, usePage } from '@inertiajs/react';

const services = [
    {
        title: 'Eligibility & Criteria',
        description: 'Review PQA eligibility requirements and the performance excellence criteria used for assessment.',
    },
    {
        title: 'Application Management',
        description: 'Start, save, and submit your organization profile and supporting documents through one portal.',
    },
    {
        title: 'Assessment & Feedback',
        description: 'Track evaluation stages and receive feedback reports to guide organizational improvement.',
    },
];

const priorities = [
    'Promote performance excellence in public and private organizations',
    'Encourage quality management, productivity, and innovation',
    'Recognize role-model organizations that demonstrate world-class performance',
];

const notices = [
    'PQA application cycle schedule and submission windows are now posted.',
    'Applicant orientation and criteria briefing sessions are open for registration.',
    'Updates to documentary requirements are available in the guidance section.',
];

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Philippine Quality Award" />
            <div className="min-h-screen bg-slate-50 text-slate-900">
                <header className="border-b border-slate-200 bg-white">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                                Republic of the Philippines
                            </p>
                            <h1 className="text-lg font-bold tracking-tight text-slate-900">Philippine Quality Award</h1>
                        </div>
                        <nav className="flex items-center gap-3 text-sm">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="rounded-md bg-blue-700 px-4 py-2 font-medium text-white transition hover:bg-blue-800"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="rounded-md border border-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
                                    >
                                        Sign in
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="rounded-md bg-blue-700 px-4 py-2 font-medium text-white transition hover:bg-blue-800"
                                    >
                                        Create account
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                <main>
                    <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white">
                        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
                            <FadeInSection delay="sm">
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">Official PQA Portal</p>
                                <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
                                    Advancing organizational excellence through the Philippine Quality Award.
                                </h2>
                                <p className="mt-5 max-w-xl text-base leading-7 text-blue-100">
                                    The PQA is the highest national recognition for exemplary organizational performance. This system
                                    supports applicant organizations from orientation to assessment and recognition.
                                </p>
                                <div className="mt-8 flex flex-wrap gap-3">
                                    <a
                                        href="#services"
                                        className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-blue-900 transition hover:bg-blue-50"
                                    >
                                        View PQA services
                                    </a>
                                    <a
                                        href="#notices"
                                        className="rounded-md border border-blue-300 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                                    >
                                        Latest PQA updates
                                    </a>
                                </div>
                            </FadeInSection>
                            <FadeInSection delay="md" className="rounded-xl border border-blue-700/50 bg-white/10 p-6 backdrop-blur">
                                <h3 className="text-lg font-semibold">Program Information</h3>
                                <div className="mt-5 grid grid-cols-2 gap-4">
                                    <HoverLiftCard className="rounded-lg bg-blue-950/60 p-4">
                                        <p className="text-2xl font-bold">National</p>
                                        <p className="text-sm text-blue-200">Quality recognition program</p>
                                    </HoverLiftCard>
                                    <HoverLiftCard className="rounded-lg bg-blue-950/60 p-4">
                                        <p className="text-2xl font-bold">Leadership</p>
                                        <p className="text-sm text-blue-200">Performance excellence focus</p>
                                    </HoverLiftCard>
                                    <HoverLiftCard className="rounded-lg bg-blue-950/60 p-4">
                                        <p className="text-2xl font-bold">Assessment</p>
                                        <p className="text-sm text-blue-200">Criteria-based evaluation process</p>
                                    </HoverLiftCard>
                                    <HoverLiftCard className="rounded-lg bg-blue-950/60 p-4">
                                        <p className="text-2xl font-bold">Improvement</p>
                                        <p className="text-sm text-blue-200">Actionable organizational feedback</p>
                                    </HoverLiftCard>
                                </div>
                            </FadeInSection>
                        </div>
                    </section>

                    <section id="services" className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
                        <FadeInSection className="mb-8">
                            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">PQA Services</p>
                            <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">What applicant organizations can do</h3>
                        </FadeInSection>
                        <StaggerGroup className="grid gap-5 md:grid-cols-3">
                            {services.map((service) => (
                                <HoverLiftCard key={service.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                                    <h4 className="text-lg font-semibold text-slate-900">{service.title}</h4>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
                                </HoverLiftCard>
                            ))}
                        </StaggerGroup>
                    </section>

                    <section className="border-y border-slate-200 bg-white">
                        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 lg:grid-cols-2 lg:px-8">
                            <FadeInSection>
                                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">Program Objectives</p>
                                <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Focused on quality and excellence</h3>
                                <ul className="mt-5 space-y-3 text-sm text-slate-700">
                                    {priorities.map((priority) => (
                                        <li key={priority} className="flex items-start gap-3">
                                            <span className="mt-2 h-2 w-2 rounded-full bg-blue-700" />
                                            <span>{priority}</span>
                                        </li>
                                    ))}
                                </ul>
                            </FadeInSection>
                            <FadeInSection delay="sm" id="notices" className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                                <h4 className="text-lg font-semibold text-slate-900">Latest PQA Notices</h4>
                                <StaggerGroup className="mt-4 space-y-3 text-sm text-slate-700">
                                    {notices.map((notice) => (
                                        <li key={notice} className="rounded-md border border-slate-200 bg-white px-4 py-3">
                                            {notice}
                                        </li>
                                    ))}
                                </StaggerGroup>
                            </FadeInSection>
                        </div>
                    </section>
                </main>

                <footer className="border-t border-slate-200 bg-white">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-6 text-sm text-slate-600 md:flex-row lg:px-8">
                        <p>Philippine Quality Award - National recognition for organizational performance excellence.</p>
                        <p>PQA Secretariat | pqainfo@dti.gov.ph</p>
                    </div>
                </footer>
            </div>
        </>
    );
}
