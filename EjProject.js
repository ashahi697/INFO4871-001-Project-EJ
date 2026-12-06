
const pile = document.querySelector("#pile");

for (let i = 0; i < 32; i++) {

    const phone = document.createElement("div");

    phone.className = "phone";

    phone.style.setProperty(
        "--left",
        (5 + (i * 37 % 84)) + "%"
    );

    phone.style.setProperty(
        "--bottom",
        (Math.floor(i / 11) * 35 + (i * 13 % 24)) + "px"
    );

    phone.style.setProperty(
        "--rotation",
        ((i * 43 % 150) - 75) + "deg"
    );

    phone.style.setProperty(
        "--delay",
        (i * 65) + "ms"
    );

    pile.appendChild(phone);
}

if ("IntersectionObserver" in window) {

    document.body.classList.add("js");

    const observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");
                entry.target.classList.add("active");

                observer.unobserve(entry.target);
            }
        });

    }, {
        threshold: 0.12
    });

    document.querySelectorAll(".reveal, .pile").forEach(function(element) {

        observer.observe(element);

    });

} else {

    pile.classList.add("active");

}

const sources = [

    [
        "Jerez, Garcés & Torres (2021). Lithium extractivism and water injustices in the Salar de Atacama.",
        "https://doi.org/10.1016/j.polgeo.2021.102382"
    ],

    [
        "Liu & Agusdinata (2020). Interdependencies of lithium mining and communities sustainability in Salar de Atacama.",
        "https://doi.org/10.1016/j.jclepro.2020.120838"
    ],

    [
        "Roche et al. Social life-cycle assessment of lithium mining in Chile.",
        "https://doi.org/10.1007/s11367-024-02378-8"
    ],

    [
        "Seefeldt. Water as property: Contention over water rights in Chile.",
        "https://doi.org/10.1111/lamp.12265"
    ],

    [
        "Amnesty International (2016). This Is What We Die For.",
        "https://www.amnesty.org/en/documents/afr62/3183/2016/en/"
    ],

    [
        "Banza Lubaba Nkulu et al. (2018). Sustainability of artisanal mining of cobalt in DR Congo.",
        "https://doi.org/10.1038/s41893-018-0139-4"
    ],

    [
        "U.S. Department of Labor. Lithium-ion battery supply chains.",
        "https://www.dol.gov/agencies/ilab/reports/child-labor/list-of-goods/supply-chains/lithium-ion-batteries"
    ],

    [
        "Banza et al. (2009). High human exposure to cobalt and other metals in Katanga.",
        "https://doi.org/10.1016/j.envres.2009.04.012"
    ],

    [
        "Apple. Environmental Progress Reports.",
        "https://www.apple.com/environment/"
    ],

    [
        "Ercan et al. (2016). Life cycle assessment of a smartphone.",
        "https://doi.org/10.2991/ict4s-16.2016.15"
    ],

    [
        "Cordella, Alfieri & Sanfelix (2021). Reducing the carbon footprint of ICT products through material efficiency strategies.",
        "https://doi.org/10.1111/jiec.13119"
    ],

    [
        "ITU & UNITAR (2024). The Global E-Waste Monitor 2024.",
        "https://ewastemonitor.info/the-global-e-waste-monitor-2024/"
    ],

    [
        "World Health Organization (2021). Children and digital dumpsites.",
        "https://www.who.int/publications/i/item/9789240023901"
    ],

    [
        "World Health Organization. Electronic waste.",
        "https://www.who.int/news-room/fact-sheets/detail/electronic-waste-(e-waste)"
    ],

    [
        "Basel Convention. E-waste amendments.",
        "https://www.basel.int/Implementation/Ewaste/EwasteAmendments/Overview/tabid/9266/Default.aspx"
    ],

    [
        "Federal Trade Commission (2021). Nixing the Fix.",
        "https://www.ftc.gov/reports/nixing-fix-ftc-report-congress-repair-restrictions"
    ],

    [
        "European Commission. Smartphones and tablets: Ecodesign requirements.",
        "https://energy-efficient-products.ec.europa.eu/product-list/smartphones-and-tablets_en"
    ],

    [
        "International Energy Agency (2024). Recycling of critical minerals.",
        "https://www.iea.org/reports/recycling-of-critical-minerals"
    ],

    [
        "Environmental Protection Agency. Used lithium-ion batteries.",
        "https://www.epa.gov/recycle/used-lithium-ion-batteries"
    ],

    [
        "U.S. Geological Survey. Mineral commodity summaries.",
        "https://www.usgs.gov/centers/national-minerals-information-center/mineral-commodity-summaries"
    ]

];

const bibliography = document.querySelector("#bibliography");

sources.forEach(function(source, index) {

    const item = document.createElement("li");

    item.id = "s" + (index + 1);

    const link = document.createElement("a");

    link.href = source[1];
    link.textContent = source[0];
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    item.appendChild(link);

    bibliography.appendChild(item);

});
