import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const SingleBanner2 = ({ banner }) => {
    const { titleFirst, titleLast, text, btnText, shape, thumb } = banner

    return (
        <>
            <div className="container">
                <div className="row align-center">
                    <div className="col-lg-12 d-flex flex-column justify-content-center align-items-center text-center">
                        <div className="content" style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
                            <h2>{titleFirst} <br /> {titleLast}</h2>
                            <p style={{ textAlign: 'center', margin: '0 auto', paddingRight: '0' }}>{text}</p>
                            <div className="button mt-30">
                                <Link className="btn circle btn-theme btn-md radius animation" href="/contact-us">{btnText}</Link>{/* Just changed the link from contact us to home for client */}
                            </div>
                            <div className="shape-circle"></div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SingleBanner2;