import React from 'react'
import Image from "next/image";
import Link from "next/link";


const CompanionCard = () => {
    return (
        <section className={"cta-section"}>
            <div className={"cta-badge"}>Start learning your way</div>
            <h2 className={"text-3xl font-bold"}>Build and personalize your learning companion</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            <Image src={"images/cta.svg"} alt={"call"} width={362} height={232}/>
            <button className={"btn-primary"}>
                <Image src={"/icons/plus.svg"} alt={"plus"} width={12} height={12}/>
                <Link href={"/companions/new"}>
                    <p>Build a new companion</p>
                </Link>
            </button>
        </section>
    )
}

export default CompanionCard