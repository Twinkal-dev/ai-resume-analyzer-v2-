import {type FormEvent, useState} from 'react';
import Navbar from "~/components/Navbar";

const Upload = () => {
    const [isProcessing, setIsProcessing] = useState(true);
    const [status, setStatus] = useState(false);
    const statusText = "Processing your resume...";

    cost handleSubmit :(e:FormEvent<HTMLFormElement>) => {}
    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover">
            <Navbar />
            <section className="main-section">
                <div className="page-heading ">
                    <h1>Smart feedback for your dream job</h1>
                    {isProcessing ? (
                        <>
                            <h2>{statusText}</h2>
                            <img src="/images/resume-scan.gif" className="w-full" />
                        </>
                    ) : (
                        <h2>Drope your resume for an ATS score and improvement tips</h2>
                    )}
                    {!isProcessing && (
                        <form id="upload-form" onSubmit={handleSubmit}>

                        </form>
                    )}
                </div>
            </section>
        </main>
    );
};

export default Upload;