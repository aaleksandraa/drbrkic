import { Link } from '@inertiajs/react';
import SiteLayout from '@/layout/SiteLayout';
import HeroV3 from '@/components/home-v3/HeroV3';
import PatientIntent from '@/components/home/PatientIntent';
import DepartmentIndex from '@/components/home/DepartmentIndex';
import ServiceIndex from '@/components/home/ServiceIndex';
import AnniversaryStory from '@/components/home/AnniversaryStory';
import DoctorsEditorial from '@/components/home/DoctorsEditorial';
import WhyUs from '@/components/home/WhyUs';
import NewsEditorial from '@/components/home/NewsEditorial';
import ConversionCta from '@/components/home/ConversionCta';
import LocationPreview from '@/components/home/LocationPreview';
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
            <PatientIntent />
            <DepartmentIndex departments={departments} />
            <ServiceIndex services={services} />
            <AnniversaryStory />
            <DoctorsEditorial doctors={doctors} />
            <WhyUs />
            <NewsEditorial news={news} />
            <ConversionCta />
            <LocationPreview />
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
