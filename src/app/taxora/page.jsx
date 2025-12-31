import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import LayoutStyle7 from '@/components/Layouts/LayoutStyle7';

const TaxoraPage = () => {
    const services = [
        {
            title: "Individual Tax Services",
            description: "Comprehensive preparation of personal income tax returns, ensuring accuracy, compliance, and the maximum refund legally available."
        },
        {
            title: "Business Tax Services",
            description: "End-to-end tax preparation for small businesses, corporations, partnerships, and LLCs, tailored to your industry and structure."
        },
        {
            title: "Refund Maximization Strategy",
            description: "Detailed review of income, deductions, and credits to legally minimize tax liability and optimize refunds."
        },
        {
            title: "IRS & State Tax Audit Assistance",
            description: "Professional guidance, documentation support, and representation during IRS and state tax audits to protect your rights and interests."
        },
        {
            title: "Sales & Use Tax Audit Support",
            description: "Specialized assistance in sales and use tax audits, including record review, reconciliation, and response to tax authorities."
        },
        {
            title: "Proactive Tax Planning",
            description: "Year-round tax planning strategies designed to reduce future tax exposure and support informed financial decision-making."
        }
    ];

    return (
        <>
            <LayoutStyle7 breadCrumb="Taxora" title="Taxora - Taxation Department">
                <div className="services-details-area overflow-hidden default-padding">
                    <div className="container">
                        <div className="services-details-items">
                            <div className="row">
                                <div className="col-xl-8 col-lg-7 order-lg-last pl-50 pl-md-15 pl-xs-15">
                                    <div className="thumb">
                                        <Image
                                            src={`/assets/img/service/tax.jpg`}
                                            alt="Taxora Taxation"
                                            width={1460}
                                            height={782}
                                        />
                                    </div>
                                    <div className="mt-40">
                                        <h2>Fintech Shield Solutions is proud to announce our taxation department: <strong>Taxora</strong></h2>
                                        <p>
                                            Taxora is our specialized branch dedicated to providing world-class tax solutions. We combine advanced financial expertise with a client-focused approach to help you navigate the complexities of taxation with confidence and transparency.
                                        </p>
                                    </div>

                                    <div className="features mt-40 mt-xs-30 mb-30 mb-xs-20">
                                        <div className="row">
                                            {services.map((service, index) => (
                                                <div key={index} className="col-lg-6 col-md-6 mb-30">
                                                    <div className="content">
                                                        <h3 className="mb-10">{service.title}</h3>
                                                        <p>{service.description}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <blockquote className="bg-gray p-4 border-l-4 border-blue-600 italic">
                                        "Taxora is committed to delivering dependable, transparent, and results-driven tax solutions you can trust."
                                    </blockquote>

                                    <div className="mt-40">
                                        <h3>Client-Focused & Confidential Service</h3>
                                        <p>
                                            We understand the importance of privacy and personalized care. Whether you're an individual or a business, our team ensures clear communication and strict confidentiality in every interaction.
                                        </p>
                                    </div>
                                </div>

                                {/* Sidebar */}
                                <div className="col-xl-4 col-lg-5 mt-md-120 mt-xs-50 services-sidebar">
                                    <div className="single-widget services-list-widget">
                                        <h4 className="widget-title">Taxora Specialties</h4>
                                        <div className="content">
                                            <ul>
                                                {services.map((service, index) => (
                                                    <li key={index}><Link href="#!">{service.title}</Link></li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <div
                                        className="single-widget bg-dark quick-contact-widget text-light"
                                        style={{ backgroundImage: `url(/assets/img/shape/15.png)` }}
                                    >
                                        <div className="content">
                                            <h3>Expert Consultation</h3>
                                            <p>
                                                Ready to optimize your tax strategy? Speak with our Taxora experts today.
                                            </p>
                                            <h2>
                                                <a href="tel:+19452672021">+19452672021</a>
                                            </h2>
                                            <h4>
                                                <a href="mailto:info@fintechshieldsolutions.com">info@fintechshieldsolutions.com</a>
                                            </h4>
                                            <Link className="btn mt-30 circle btn-sm btn-gradient" href="/contact-us">
                                                Book a Session
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </LayoutStyle7>
        </>
    );
};

export default TaxoraPage;
