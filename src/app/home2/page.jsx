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
import TaxoraPopup from '@/components/popup/TaxoraPopup';

export const metadata = {
    title: "Fintech Shield Solutions LLC"
}

export default function Home2() {
    return (
        <>
            <TaxoraPopup />
            <LayoutStyle2>
                <BannerStyle2 />
                
                {/* Taxora Promotional Section */}
                <div className="about-style-two-area default-padding">
                    <div className="container">
                        <div className="row align-center">
                            <div className="col-lg-5 about-style-two">
                                <div className="thumb">
                                    <Image 
                                        src="/assets/img/service/tax.jpg" 
                                        alt="Taxora" 
                                        width={800} 
                                        height={600}
                                        style={{ borderRadius: '10px' }}
                                    />
                                    <div className="shape">
                                        <Image 
                                            src="/assets/img/shape/anim-5.png" 
                                            alt="Shape" 
                                            width={200} 
                                            height={200}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 offset-lg-1 about-style-two">
                                <div className="content">
                                    <h2 className="title mb-30"><strong>Taxora</strong></h2>
                                    <h5 className="sub-title text-primary mb-20" style={{ color: '#d33383'}}>Premier Taxation Department</h5>
                                    <p className="mb-40">
                                        We are expanding our horizons to serve you better. Taxora brings you expert tax solutions with the same reliability and excellence you expect from Fintech Shield Solutions.
                                    </p>
                                    <ul className="list-item mb-40">
                                        <li><i className="fas fa-check-circle" style={{ color: '#d33383', marginRight: '10px' }}></i> Corporate & Personal Tax Filing</li>
                                        <li><i className="fas fa-check-circle" style={{ color: '#d33383', marginRight: '10px' }}></i> Strategic Tax Planning</li>
                                        <li><i className="fas fa-check-circle" style={{ color: '#d33383', marginRight: '10px' }}></i> Regulatory Compliance</li>
                                    </ul>
                                    <Link className="btn btn-gradient circle btn-md" href="/taxora">
                                        Explore Taxora Services
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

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
