import { Link } from '@inertiajs/react';
import SiteLayout from '@/layout/SiteLayout';
import HeroV3 from '@/components/home-v3/HeroV3';
import VisitsV3 from '@/components/home-v3/VisitsV3';
import DepartmentExplorerV3 from '@/components/home-v3/DepartmentExplorerV3';
import ServicesV3 from '@/components/home-v3/ServicesV3';
import DoctorsV3 from '@/components/home-v3/DoctorsV3';
import NewsV3 from '@/components/home-v3/NewsV3';
import ContactV3 from '@/components/home-v3/ContactV3';
import type {
    HomeDepartment,
    HomeDoctor,
    HomeNewsArticle,
    HomeService,
    SeoData,
    SpecialistVisitItem,
} from '@/types';

interface HomeV3Props {
    departments: HomeDepartment[];
    services: HomeService[];
    doctors: HomeDoctor[];
    news: HomeNewsArticle[];
    specialistVisits: SpecialistVisitItem[];
    seo: SeoData;
}

export default function HomeV3({ departments, services, doctors, news, specialistVisits, seo }: HomeV3Props) {
    return (
        <SiteLayout seo={seo}>
            <HeroV3 visits={specialistVisits} news={news} />
            <DepartmentExplorerV3 departments={departments} />
            <ServicesV3 services={services} />
            <VisitsV3 visits={specialistVisits} />
            <DoctorsV3 doctors={doctors} />
            <NewsV3 news={news} />
            <ContactV3 />
            <p className="border-t border-ink/8 bg-mineral px-4 py-2.5 text-center text-[0.78rem] text-ink-faint">
                Prijedlog početne (v3) ·{' '}
                <Link href="/" className="font-semibold text-teal-700 hover:text-teal-900">
                    trenutna verzija
                </Link>
                {' · '}
                <Link href="/v2" className="font-semibold text-teal-700 hover:text-teal-900">
                    v2
                </Link>
            </p>
        </SiteLayout>
    );
}
