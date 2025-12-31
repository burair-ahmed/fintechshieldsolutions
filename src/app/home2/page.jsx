import LayoutStyle2 from '@/components/Layouts/LayoutStyle2';
import Image from 'next/image';
import AboutStyle2 from '@/components/about/AboutStyle2';
import BannerStyle2 from '@/components/banner/BannerStyle2';
import FaqStyle1 from '@/components/faq/FaqStyle1';
import FeatureStyle1 from '@/components/feature/FeatureStyle1';
import PartnerStyle1 from '@/components/partner/PartnerStyle1';
import ServicesStyle2 from '@/components/services/ServicesStyle2';
import TestimonialStyle2 from '@/components/testimonial/TestimonialStyle2';
import ProjectStyle2 from '@/components/project/ProjectStyle2';
import React from 'react';
import ContactStyle2 from '@/components/contact/ContactStyle2';
import FunFactStyle1 from '@/components/fun/FunFactStyle1';
import BlogStyle2 from '@/components/blog/BlogStyle2';
import Link from 'next/link';

export const metadata = {
    title: "Fintech Shield Solutions LLC"
}

export default function Home2() {
    return (
        <>
            <LayoutStyle2>
                <BannerStyle2 />
                <FeatureStyle1 />
                <ServicesStyle2 />
                
                {/* View More Button */}
                {/* <div className="button">
                    <Link href={`/services-2`}>View More</Link>
                    <div className="devider"></div>
                </div>
                 */}
                {/* <PartnerStyle1 sectionClass="default-padding" /> */}
                <AboutStyle2 sectionClass="bg-gray" />
                
                {/* Taxora Promotional Section */}
                <div className="taxora-promo-section default-padding-top pb-70">
                    <div className="container">
                        <div className="row align-center">
                            <div className="col-lg-6">
                                <div className="thumb">
                                    <Image 
                                        src="/assets/img/service/tax.jpg" 
                                        alt="Taxora" 
                                        width={800} 
                                        height={600}
                                        className="rounded shadow-lg"
                                    />
                                </div>
                            </div>
                            <div className="col-lg-6 pl-50 pl-md-15 pl-xs-15 mt-md-50 mt-xs-40">
                                <div className="content">
                                    <h4 className="sub-title">New Department</h4>
                                    <h2 className="title">Fintech is proud to announce our <br /> Taxation Department: <strong>Taxora</strong></h2>
                                    <p>
                                        We are expanding our horizons to serve you better. Taxora brings you expert tax solutions with the same reliability and excellence you expect from Fintech Shield Solutions.
                                    </p>
                                    <Link className="btn btn-gradient circle btn-md" href="/taxora">
                                        Explore Taxora Services
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <FaqStyle1 />
                {/* <TestimonialStyle2 /> */}
                {/* <ProjectStyle2 projectTitle={true} /> */}
                <ContactStyle2 />
                {/* <FunFactStyle1 /> */}
                {/* <BlogStyle2 /> */}
            </LayoutStyle2>
        </>
    );
};
