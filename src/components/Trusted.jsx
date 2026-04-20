export default function Trusted() {
    const logos = [
        "NovaTech", "Axiom Corp", "Helix Labs", "DataPrime",
        "VectorAI", "CloudNine", "PulseWork", "SynapseX"
    ];

    return (
        <section className="trusted" aria-label="Trusted by leading companies">
            <div className="trusted-container">
                <p className="trusted-label">Trusted by innovative companies</p>
                <div className="trusted-logos">
                    <div className="trusted-track">
                        {logos.map((logo, index) => (
                            <div key={`logo-1-${index}`} className="trust-logo">{logo}</div>
                        ))}
                        {logos.map((logo, index) => (
                            <div key={`logo-2-${index}`} className="trust-logo">{logo}</div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
