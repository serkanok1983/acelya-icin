#!/usr/bin/env node
/**
 * Açelya — site tutarlılık denetimi (derleme adımı olmayan statik site için)
 *
 *  - her sayfada data-page, viewport, lang="tr", <title>
 *  - sayfalar arası bağlantılar ve ana menü bağlantıları çözülüyor mu
 *  - index.html menüsünde olmayan sayfa var mı
 *  - sw.js önbellek listesi dosyaları var mı
 *  - shared/digest/<slug>.js dosyaları şemaya uyuyor mu (bağlantı, kaynak, HTML)
 *
 * Kullanım: node scripts/check-site.mjs [--require-digests] [--quiet] [--only slug1,slug2]
 * Çıkış kodu: hata varsa 1.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import vm from "node:vm";

const ROOT = resolve(new URL("..", import.meta.url).pathname);
const args = process.argv.slice(2);
const REQUIRE_DIGESTS = args.includes("--require-digests");
const QUIET = args.includes("--quiet");
const ONLY = (() => { const i = args.indexOf("--only"); return i >= 0 ? args[i + 1].split(",") : null; })();

const errors = [];
const warnings = [];
let openstaxSections = 0;
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

const SKIP_DIGEST = new Set(["index", "404", "bilgi", "ogrenme-yollari", "onsart", "defterim"]);
const ALLOWED_TAGS = new Set(["p", "strong", "em", "b", "i", "sup", "sub", "code", "kbd", "var", "br", "span", "small", "ul", "ol", "li", "a", "mark"]);
const FIELDS = new Set(["Matematik", "Fizik", "Kimya", "Biyoloji", "Bilgisayar Bilimi", "Yer ve Uzay", "Yer ve Çevre Bilimleri", "Mühendislik", "Toplum ve Ekonomi", "Oyun", "Dil ve Edebiyat", "Zihin ve Davranış", "Tarih ve Toplum", "Felsefe ve Mantık", "Sanat ve Müzik", "İnsan Bedeni", "Din ve İnanç", "Sinema"]);
const LEVELS = new Set(["Lise hazırlık", "Lise", "Lise ileri", "Lise–Lisans", "Lisans"]);
const SOURCE_PREFIXES = [
  "https://www.ebi.ac.uk/training/online/courses/guide-to-sequence-analysis-tools/sequence-alignment/",
  "https://www-archiv.fdm.uni-hamburg.de/lhn/node/106.html",
  "https://about.usps.com/newsroom/statements/010226-postmarking-myths-and-facts.htm",
  "https://algs4.cs.princeton.edu/44sp/",
  "https://alumni.media.mit.edu/~ayush/USFAudio/tutorial/1-pcm.html",
  "https://apps.bea.gov/scb/pdf/misc/nipaguid.pdf",
  "https://assembly-line-balancing.de/",
  "https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/87812.pdf",
  "https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/District_Energy_Fact_Sheet.pdf",
  "https://books.gw-project.org/basic-hydrogeology-an-introduction-to-the-fundamentals-of-groundwater-science/chapter/storage-parameters/",
  "https://books.gw-project.org/conceptual-and-visual-understanding-of-hydraulic-head-and-groundwater-flow/chapter/darcys-law/",
  "https://courses.cs.washington.edu/courses/cse417/24au/lectures/Lecture10/Lecture10_ho.pdf",
  "https://data360files.worldbank.org/data360-data/metadata/WB_WDI/WB_WDI_SI_POV_GAPS.pdf",
  "https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SI.POV.GINI",
  "https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SL.EMP.TOTL.SP.ZS",
  "https://databank.worldbank.org/metadataglossary/world-development-indicators/series/TT.PRI.MRCH.XD.WD",
  "https://datanalytics.worldbank.org/PIP-Methodology/",
  "https://droitromain.univ-grenoble-alpes.fr/Anglica/D19_Scott.htm",
  "https://droitromain.univ-grenoble-alpes.fr/Anglica/gai2_Poste.htm",
  "https://droitromain.univ-grenoble-alpes.fr/Anglica/gai3_Poste.htm",
  "https://droitromain.univ-grenoble-alpes.fr/Anglica/gai4_Poste.htm",
  "https://datatopics.worldbank.org/world-development-indicators/themes/poverty-and-inequality.html",
  "https://dictionary.archivists.org/entry/original-order.html",
  "https://dictionary.archivists.org/entry/provenance.html",
  "https://docs.qgis.org/3.40/en/docs/gentle_gis_introduction/coordinate_reference_systems.html",
  "https://docs.qgis.org/3.40/en/docs/gentle_gis_introduction/raster_data.html",
  "https://docs.qgis.org/3.40/en/docs/gentle_gis_introduction/spatial_analysis_interpolation.html",
  "https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.chebyshev.html",
  "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.gmean.html",
  "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.hmean.html",
  "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.permutation_test.html",
  "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.zscore.html",
  "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3AEquivalised_disposable_income",
  "https://gdal.org/en/stable/tutorials/geotransforms_tut.html",
  "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-crossings/",
  "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-toolbox/",
  "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/sidewalks/design-guidance/",
  "https://graphics.stanford.edu/~seander/bithacks.html#IntegerLogDeBruijn",
  "https://guides.libraries.psu.edu/sanbornmaps",
  "https://guides.loc.gov/chronicling-america/about-the-collection",
  "https://icom.museum/en/resources/standards-guidelines/objectid/",
  "https://ies.org/definitions/daylight-factor/",
  "https://ilostat.ilo.org/databases/lfs/description/",
  "https://learn.microsoft.com/en-us/dotnet/api/system.drawing.imaging.bitmapdata.stride",
  "https://learn.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-bitmapinfoheader",
  "https://learn.microsoft.com/en-us/windows/win32/gdi/bitmap-compression",
  "https://mathbooks.unl.edu/Contemporary/sec-8-1-banzhaf.html",
  "https://musictheory.pugetsound.edu/mt21c/AccompanimentalTexture.html",
  "https://musictheory.pugetsound.edu/mt21c/DurationalSymbols.html",
  "https://musictheory.pugetsound.edu/mt21c/HarmonicRhythm.html",
  "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
  "https://musictheory.pugetsound.edu/mt21c/MotiveSection.html",
  "https://musictheory.pugetsound.edu/mt21c/Notation.html",
  "https://musictheory.pugetsound.edu/mt21c/PedalPoint.html",
  "https://musictheory.pugetsound.edu/mt21c/PhraseSection.html",
  "https://musictheory.pugetsound.edu/mt21c/Pitch.html",
  "https://musictheory.pugetsound.edu/mt21c/Texture.html",
  "https://musictheory.pugetsound.edu/mt21c/meter.html",
  "https://nacto.org/publication/transit-street-design-guide/transit-system-strategies/network-strategies/fares-boarding/",
  "https://nrich.maths.org/problems/proof-picks-theorem",
  "https://online.stat.psu.edu/stat506/Lesson01",
  "https://online.stat.psu.edu/stat506/Lesson03",
  "https://online.stat.psu.edu/stat506/Lesson06",
  "https://online.stat.psu.edu/stat506/Lesson07",
  "https://online.stat.psu.edu/stat506/Lesson11",
  "https://optima.cs.cityu.edu.hk/research/moo.html",
  "https://oralhistory.org/best-practices/",
  "https://passipedia.org/basics/building_physics_-_basics/thermal_bridges/thermal_bridge_definition",
  "https://passipedia.org/basics/building_physics_-_basics/thermal_bridges/thermal_bridges_catalogue",
  "https://people.richland.edu/james/summer15/m160/decision.html",
  "https://proj.org/en/stable/operations/projections/merc.html",
  "https://pvpmc.sandia.gov/modeling-guide/1-weather-design-inputs/plane-of-array-poa-irradiance/",
  "https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/cell-temperature/fuentes-cell-temperature/",
  "https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/point-value-models/pvwatts/",
  "https://stat.ethz.ch/R-manual/R-devel/library/base/html/mean.html",
  "https://stat.ethz.ch/R-manual/R-devel/library/boot/html/boot.html",
  "https://stat.ethz.ch/R-manual/R-devel/library/boot/html/empinf.html",
  "https://stat.ethz.ch/R-manual/R-devel/library/datasets/html/UCBAdmissions.html",
  "https://stat.ethz.ch/R-manual/R-devel/library/grDevices/html/boxplot.stats.html",
  "https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/hist.html",
  "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/ecdf.html",
  "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/mad.html",
  "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/quantile.html",
  "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/sd.html",
  "https://stoye.economics.cornell.edu/docs/CeMMAP-Stoye.pdf",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/MS.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ND.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/PH.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/TC.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-abbr.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-catchwords.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-del.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-expan.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-gap.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-handShift.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-l.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-lb.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-note.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-orig.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-persName.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-rdg.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-reg.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-subst.html",
  "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-supplied.html",
  "https://web.math.princeton.edu/math_alive/Voting/Lab2/Weighted.html",
  "https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf",
  "https://webhome.phy.duke.edu/~dtl/136126/36hi_eqn.html",
  "https://wedocs.unep.org/items/35aa90cd-7536-41d2-a0fa-804872badf6e",
  "https://www.analog.com/media/en/training-seminars/tutorials/MT-001.pdf",
  "https://www.archives.gov/education/lessons/woman-suffrage/petition-to-congress",
  "https://www.archives.gov/education/lessons/worksheets",
  "https://www.archives.gov/education/lessons/worksheets/analyze-a-written-document-intermediate",
  "https://www.archives.gov/research/military/logbooks/naval-deck-logs",
  "https://www.bea.gov/resources/guide-interactive-industry-input-output-accounts-tables",
  "https://www.bea.gov/resources/methodologies/nipa-handbook/pdf/chapters-01-04.pdf",
  "https://www.bea.gov/sites/default/files/methodologies/IOmanual_092906.pdf",
  "https://www.census.gov/about/history/historical-censuses-and-surveys/census-programs-surveys/decennial-census/methods.html",
  "https://www.census.gov/programs-surveys/decennial-census/technical-documentation/questionnaires.1790_Census.html",
  "https://www.census.gov/topics/public-sector/congressional-apportionment/about/historical-perspective.html",
  "https://www.cmu.edu/cee/projects/PMbook/10_Fundamental_Scheduling_Procedures.html",
  "https://www.cs.cmu.edu/~arielpro/15896s15/docs/896s15-7.pdf",
  "https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pdf/04GreedyAlgorithmsI.pdf",
  "https://www.csfieldguide.org.nz/en/chapters/coding-compression/huffman-coding/",
  "https://www.csfieldguide.org.nz/en/chapters/coding-compression/run-length-encoding/",
  "https://www.epa.gov/green-infrastructure/types-green-infrastructure",
  "https://www.epa.gov/greenerproducts/cmore",
  "https://www.epa.gov/smm/best-practices-reducing-reusing-and-recycling-construction-and-demolition-materials",
  "https://www.epa.gov/smm/sustainable-materials-management-non-hazardous-materials-and-waste-management-hierarchy",
  "https://www.epa.gov/sourcewaterprotection/urbanization-and-stormwater-runoff",
  "https://www.epa.gov/system/files/documents/2024-12/financial_assessment_of_us_recycling_system_infrastructure.pdf",
  "https://www.fao.org/4/X0490E/x0490e0e.htm",
  "https://www.fao.org/4/x0490e/x0490e0a.htm",
  "https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html",
  "https://www.ilo.org/publications/consumer-price-index-manual-concepts-and-methods-2020",
  "https://www.justice.gov/atr/herfindahl-hirschman-index",
  "https://www.lamsade.dauphine.fr/~airiau/Teaching/CoopGames/2012/coopgames-7%5B8up%5D.pdf",
  "https://www.lindo.com/downloads/PDF/LINGO.pdf#page=839",
  "https://www.math.ucdavis.edu/~latte/background/countingLecture/pick/pick/",
  "https://www.minneapolisfed.org/article/2000/a-widget-example-of-the-herfindahlhirschman-index",
  "https://www.moma.org/collection/terms/woodcut",
  "https://www.nationalacademies.org/read/24766/chapter/4",
  "https://www.nationalacademies.org/read/24766/chapter/5",
  "https://www.nga.gov/educational-resources/elements-art/elements-art-color",
  "https://www.nga.gov/educational-resources/elements-art/elements-art-line",
  "https://www.nga.gov/educational-resources/elements-art/elements-art-shape",
  "https://www.nga.gov/educational-resources/elements-art/elements-art-texture",
  "https://www.oecd.org/en/data/indicators/terms-of-trade.html",
  "https://www.ozanyarman.com/files/Abjad-JIMS-071119.pdf",
  "https://www.oecd.org/en/publications/oecd-handbook-on-the-compilation-of-household-distributional-results-on-income-consumption-and-saving-in-line-with-national-accounts-totals_5a3b9119-en/full-report/component-11.html",
  "https://www.rfc-editor.org/rfc/rfc4648.html#section-4",
  "https://www.unicode.org/reports/tr29/",
  "https://www.unicode.org/versions/Unicode18.0.0/core-spec/chapter-3/",
  "https://www.yorku.ca/mack/hci1992.html",
  "https://www150.statcan.gc.ca/n1/en/pub/62-553-x/62-553-x2019001-eng.pdf#page=73",
  "https://zr.planning.nyc.gov/article-i/chapter-2",
  "https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/",
  "https://openstax.org/", "https://ocw.mit.edu/", "https://phet.colorado.edu/",
  "https://tr.wikipedia.org/wiki/", "https://en.wikipedia.org/wiki/",
  "https://tr.khanacademy.org/", "https://www.khanacademy.org/",
  "http://hyperphysics.phy-astr.gsu.edu/", "https://www.feynmanlectures.caltech.edu/",
  "https://mathworld.wolfram.com/", "https://www.3blue1brown.com/", "https://oeis.org/",
  "https://plato.stanford.edu/", "https://iep.utm.edu/", "https://www.britannica.com/", "https://sozluk.gov.tr/", "https://www.nisanyansozluk.com/", "https://ourworldindata.org/", "https://stratigraphy.org/", "https://www.loc.gov/", "https://www.gutenberg.org/", "https://www.metmuseum.org/", "https://www.si.edu/", "https://www.nps.gov/", "https://www.tdk.gov.tr/", "https://islamansiklopedisi.org.tr/",
  "https://psychclassics.yorku.ca/",
  "https://peirce.org/writings/", "https://fr.wikisource.org/wiki/Cours_de_linguistique_g%C3%A9n%C3%A9rale/", "https://www.jstor.org/stable/536768",
  "https://www.oswaldspenglersociety.com/sources", "https://books.google.com/books/about/A_Study_of_History.html",
  "https://books.google.co.uk/books?id=4Is6AAAAMAAJ", "https://books.google.com/books/about/Social_Systems.html",
  "https://www.marxists.org/archive/marx/works/", "https://www.econlib.org/library/Marshall/",
  "https://bcub.ro/lib2life/The%20general%20theory_Keynes", "https://www.aeaweb.org/aer/top20/",
  "https://cooperative-individualism.org/commons-john_institutional-economics-1931.htm",
  "https://competitionandappropriation.econ.ucla.edu/wp-content/uploads/sites/95/2020/12/Mengerprinciples.pdf",
  "https://socio.ch/_original/sim/soziologie/", "https://garfield.library.upenn.edu/classics1980/",
  "https://www.penguinrandomhouse.com/books/61106/", "https://catalogue.bnf.fr/ark:/12148/cb34628792q.public",
  "https://www.ucpress.edu/books/the-constitution-of-society/paper", "https://www.jstor.org/stable/660328",
  "https://www.jstor.org/stable/20024056", "https://www.jstor.org/stable/j.ctvcm4g4q",
  "https://undpress.nd.edu/9780268158781/after-virtue/", "https://www.hachettebookgroup.com/titles/susan-moller-okin/",
  "https://wwws.loc.gov/exhibits/freud/", "https://adler.school/archivo/adler/", "https://press.princeton.edu/books/",
  "https://findingaids.library.upenn.edu/records/", "https://wilhelmreichmuseum.org/about/research-and-publications/",
  "https://www.freud.org.uk/schools/resources/", "https://melanie-klein-trust.org.uk/theory/",
  "https://web-facstaff.sas.upenn.edu/~cavitch/pdf-library/", "https://press.uchicago.edu/ucp/books/",
  "https://faculty.las.illinois.edu/rrushing/", "https://fromm-online.org/en/life/", "https://jamanetwork.com/journals/",
  "https://www.viktorfrankl.org/books_by_vf.html", "https://search.worldcat.org/es/title/", "https://projects.ori.org/lrg/",
  "https://www.icisleri.gov.tr/kurumlar/icisleri.gov.tr/", "https://emotion.wisc.edu/wp-content/uploads/",
  "https://archive.org/", "https://www.pewresearch.org/", "https://www.who.int/", "https://icd.who.int/", "https://www.psychiatry.org/", "https://www.nimh.nih.gov/", "https://www.saglik.gov.tr/", "https://tr.wikisource.org/", "https://en.wikisource.org/", "https://www.mevzuat.gov.tr/", "https://europepmc.org/", "https://www.ebi.ac.uk/europepmc/", "https://www.ncbi.nlm.nih.gov/", "https://pubmed.ncbi.nlm.nih.gov/", "https://pmc.ncbi.nlm.nih.gov/",
  "https://journals.plos.org/",
  "https://davidbordwell.net/essays/classical.php", "https://www.davidbordwell.net/books/poetics_03narrative.pdf",
  "https://www.bfi.org.uk/sight-and-sound/features/roots-neorealism", "https://www.bfi.org.uk/sight-and-sound/features/peak-silent-cinema",
  "https://www.dfi.dk/files/docs/2018-02/film-dogme",
  "https://www.ucpress.edu/books/what-is-cinema-volume-i/", "https://www.ucpress.edu/books/film-as-art-50th-anniversary-printing/",
  "https://doi.org/10.1093/screen/16.3.6",
  "https://cup.columbia.edu/book/audio-vision-sound-on-screen/", "https://filmglossary.ccnmtl.columbia.edu/term/diegetic-sound/",
  "https://www.routledge.com/An-Actors-Work/Eyre-Stanislavski/", "https://strasberg.edu/about/what-is-method-acting/",
  "https://classes.stellaadler.com/about/core-beliefs/", "https://iupress.org/9780253070166/introduction-to-documentary-fourth-edition/",
  "https://www.moma.org/collection/works/318339",
  "https://commons.wikimedia.org/wiki/File:The_Great_Train_Robbery_(1903),_Original_version.webm",
  "https://commons.wikimedia.org/wiki/File:Frankenstein_-_Edison_Mfg._Co.,_1910.webm",
  "https://blogs.loc.gov/now-see-hear/2018/10/frankenstein-post/",
  "https://ogmmateryal.eba.gov.tr/panel/upload/", "https://oyc.yale.edu/english/engl-300/",
  "https://www.lib.uci.edu/sites/all/docs/wellek/iser/", "https://www.upress.umn.edu/9780816610372/",
  "https://classics.mit.edu/Aristotle/", "https://www.folger.edu/explore/shakespeares-works/",
  "https://www.bloomsbury.com/ca/brecht-on-theatre-", "https://www.bloomsbury.com/us/theatre-of-the-absurd-",
  "https://www.poetryfoundation.org/education/glossary/", "https://www.jcf.org/learn/joseph-campbell-heros-journey",
  "https://utpdistribution.com/9780801491467/", "https://utpdistribution.com/9780801410994/",
  "https://anthology.lib.virginia.edu/work/Shelley/", "https://www.routledge.com/A-Theory-ofAdaptation/",
  "https://onlinelibrary.wiley.com/doi/10.1111/j.1439-0310.1963.tb01161.x",
  "https://www.uv.mx/personal/tcarmona/files/2010/08/Gould-and-Lewontin-1979c.pdf",
  "https://www.cep.ucsb.edu/wp-content/uploads/2023/06/Evolutionary-Psychology-A-Primer-",
  "https://www.routledge.com/The-Interpersonal-Theory-of-Psychiatry/", "https://www.routledge.com/Relationality-From-Attachment-to-Intersubjectivity/",
  "https://www.penguinrandomhouse.com/books/11358/", "https://www.penguinrandomhouse.com/books/54247/",
  "https://www.degruyterbrill.com/document/doi/10.4159/9780674076686/",
  "https://www.marxists.org/archive/luria/works/1976/", "https://lchcautobio.ucsd.edu/cole-lchc-publications/",
  "https://books.google.com/books/about/Writings_for_a_Liberation_Psychology.html", "https://groveatlantic.com/book/black-skin-white-masks-2/",
  "https://doi.org/10.1002/bs.3830010402", "https://www.thebowencenter.org/introduction-eight-concepts",
  "https://us.macmillan.com/books/9780809071944/mythologies/", "https://www.penguinrandomhouse.com/books/159783/",
  "https://www.cdc.gov/", "https://www.nih.gov/", "https://www.niaid.nih.gov/", "https://www.fda.gov/", "https://www.ema.europa.eu/", "https://www.titck.gov.tr/",
  "https://www.iaea.org/", "https://www.radiologyinfo.org/", "https://www.icrp.org/", "https://www.nobelprize.org/",
  "https://apastyle.apa.org/", "https://www.chicagomanualofstyle.org/", "https://www.isnadsistemi.org/", "https://isnadsistemi.org/", "https://iupac.org/", "https://www.ciaaw.org/", "https://ciaaw.org/",
  "https://www.anayasa.gov.tr/", "https://kararlarbilgibankasi.anayasa.gov.tr/", "https://www.yargitay.gov.tr/", "https://www.danistay.gov.tr/", "https://www.tbmm.gov.tr/", "https://www.adalet.gov.tr/",
  "https://hudoc.echr.coe.int/", "https://www.echr.coe.int/", "https://www.coe.int/", "https://www.un.org/", "https://www.ohchr.org/", "https://www.icc-cpi.int/", "https://www.icj-cij.org/",
  "https://www.law.cornell.edu/", "https://www.legislation.gov.uk/", "https://www.genome.gov/", "https://www.uniprot.org/", "https://www.ensembl.org/", "https://rest.uniprot.org/",
  "https://aa.usno.navy.mil/",
  "https://www5.tbmm.gov.tr/",
  "https://www.resmigazete.gov.tr/",
  "https://population.un.org/", "https://data.tuik.gov.tr/", "https://www.mortality.org/",
  "https://wals.info/", "https://www.eva.mpg.de/",
  "https://intcal.org/", "https://www.cambridge.org/", "https://whc.unesco.org/", "https://www.unesco.org/",
  "https://www.nrel.gov/", "https://www.energy.gov/", "https://refractiveindex.info/", "https://www.ioffe.ru/SVA/NSM/", "http://www.ioffe.ru/SVA/NSM/", "https://janaf.nist.gov/",
  "https://goldbook.iupac.org/", "https://webbook.nist.gov/", "https://www.nist.gov/", "https://www.itl.nist.gov/div898/handbook/", "https://physics.nist.gov/", "https://www.bipm.org/",
  "https://www.ncbi.nlm.nih.gov/", "https://pubmed.ncbi.nlm.nih.gov/", "https://pmc.ncbi.nlm.nih.gov/", "https://www.biointeractive.org/",
  "https://tubes.mit.edu/",
  "https://web.mit.edu/", "https://www.fhwa.dot.gov/", "https://www.eia.gov/", "https://cie.co.at/",
  "https://www.itf-oecd.org/", "https://unhabitat.org/",
  "https://math.bu.edu/", "https://dummit.cos.northeastern.edu/",
  "https://engineeringstatics.org/", "https://engcourses-uofa.ca/",
  "https://steelconstruction.info/", "https://www.enerpac.com/", "https://www.parker.com/",
  "https://www.20sim.com/", "https://academy.boschrexroth.com/", "https://www.ksb.com/",
  "https://www.numdam.org/",
  "https://pi.math.cornell.edu/", "https://mathshistory.st-andrews.ac.uk/",
  "https://tilings.math.uni-bielefeld.de/", "https://www.math.utah.edu/", "https://www.cs.toronto.edu/",
  "https://www.mathworks.com/", "https://maths-people.anu.edu.au/",
  "https://webhomes.maths.ed.ac.uk/", "https://www.mit.edu/",
  "https://people.ucsc.edu/", "https://underactuated.mit.edu/", "https://courses.seas.harvard.edu/",
  "https://math.hmc.edu/", "https://web.williams.edu/", "https://research.monash.edu/",
  "https://theory.stanford.edu/",
  "https://www.computerhistory.org/",
  "https://www.cryptomuseum.com/", "https://www.codesandciphers.org.uk/", "https://blog.sciencemuseum.org.uk/",
  "https://www.cs.cornell.edu/", "https://courses.cs.cornell.edu/",
  "https://xlinux.nist.gov/dads/", "https://www.postgresql.org/docs/", "https://www.sqlite.org/", "https://inst.eecs.berkeley.edu/~cs188/", "https://en.bilgem.tubitak.gov.tr/",
  "https://alvyray.com/",
  "https://newt.phys.unsw.edu.au/",
  "https://penelope.uchicago.edu/",
  "https://www.cs.yale.edu/", "https://www.cs.auckland.ac.nz/", "https://moogfoundation.org/",
  "https://science.nasa.gov/", "https://www.nasa.gov/", "https://www.esa.int/", "https://www.jpl.nasa.gov/",
  "https://nssdc.gsfc.nasa.gov/",
  "https://earthobservatory.nasa.gov/", "https://climate.nasa.gov/",
  "https://www.noaa.gov/", "https://gml.noaa.gov/", "https://www.weather.gov/", "https://oceanservice.noaa.gov/",
  "https://tidesandcurrents.noaa.gov/", "https://www.ngdc.noaa.gov/", "https://www.ncei.noaa.gov/",
  "https://www.usgs.gov/", "https://earthquake.usgs.gov/", "https://pubs.usgs.gov/",
  "https://www.ipcc.ch/", "https://www.iris.edu/", "https://www.wmo.int/", "https://wmo.int/",
  "https://developer.mozilla.org/", "https://docs.python.org/", "https://www.w3.org/",
  "https://plato.stanford.edu/entries/", "https://www.nobelprize.org/", "https://arxiv.org/abs/",
  "https://acikders.tuba.gov.tr/", "https://bilimgenc.tubitak.gov.tr/", "https://www.tubitak.gov.tr/",
  "https://www.un.org/", "https://data.worldbank.org/", "https://data-explorer.oecd.org/", "https://www.tcmb.gov.tr/", "https://www.imf.org/",
  "https://people.csail.mit.edu/rivest/pubs/", "https://people.math.harvard.edu/~ctm/home/text/others/shannon/",
  "https://scholarlycommons.pacific.edu/euler-works/", "https://makingscience.royalsociety.org/items/",
  "https://www.wma.net/policies-post/wma-declaration-of-helsinki/", "https://lrc.la.utexas.edu/books/reader/",
  "https://patents.google.com/patent/", "https://mathcs.clarku.edu/~djoyce/java/elements/",
  "https://www.nature.com/articles/", "https://www.u-cursos.cl/ingenieria/2022/2/DPDIMINPM03/1/material_docente/",
  "https://doi.org/10.1007/BF03025367",
  "https://minds.wisconsin.edu/bitstream/1793/9496/", "https://oa.ee.tsinghua.edu.cn/ouzhijian/pgm/pgm-pdf/",
  "https://eceweb1.rutgers.edu/~gajic/pdffiles/", "https://www.cl.cam.ac.uk/techreports/",
  "https://www.yorku.ca/pclassic/Lovelace/", "https://www.sjsu.edu/faculty/gerstman/StatPrimer/",
  "https://www.convexoptimization.com/TOOLS/Kahan.pdf", "https://isn.ucsd.edu/courses/bggn260/reading/",
  "https://web.stanford.edu/class/cme324/classics/", "https://bowringj.people.charleston.edu/classes/csci%20362/docs/",
  "https://www.nlr.gov/pv/cell-efficiency",
];

const pages = readdirSync(ROOT).filter((f) => f.endsWith(".html")).map((f) => f.replace(/\.html$/, "")).sort();
const pageSet = new Set(pages);
const html = Object.fromEntries(pages.map((p) => [p, readFileSync(join(ROOT, `${p}.html`), "utf8")]));

/* ── Sayfa temel kontrolleri ── */
for (const p of pages) {
  const s = html[p];
  if (!/<html[^>]*\blang="tr"/.test(s)) err(`${p}.html: <html lang="tr"> yok`);
  if (!/name="viewport"/.test(s)) err(`${p}.html: viewport meta yok`);
  if (!/<title>[^<]+<\/title>/.test(s)) err(`${p}.html: <title> yok`);
  if (p !== "index") {
    const m = s.match(/<body[^>]*data-page="([^"]+)"/);
    if (!m) err(`${p}.html: <body data-page> yok`);
    else if (m[1] !== p) err(`${p}.html: data-page="${m[1]}" dosya adıyla uyuşmuyor`);
    if (!/shared\/app\.js/.test(s)) err(`${p}.html: shared/app.js yüklenmiyor`);
    if (!/shared\/theme\.css/.test(s)) err(`${p}.html: shared/theme.css yüklenmiyor`);
  }
  // iç bağlantılar
  const links = [...s.matchAll(/href="([a-z0-9+-]+\.html)(?:[#?][^"]*)?"/gi)].map((m) => m[1]);
  for (const l of links) if (!existsSync(join(ROOT, l))) err(`${p}.html: kırık bağlantı ${l}`);
  // sabitlenmemiş CDN
  for (const m of s.matchAll(/src="(https:\/\/cdn\.jsdelivr\.net\/npm\/[^"@/]+)\//g)) err(`${p}.html: sürümsüz CDN paketi ${m[1]}`);
}

/* ── Ana menü ── */
const menuHrefs = new Set([...html.index.matchAll(/href: "([^"]+\.html)"/g)].map((m) => m[1]));
for (const h of menuHrefs) if (!existsSync(join(ROOT, h))) err(`index.html menüsü var olmayan sayfaya gidiyor: ${h}`);
for (const p of pages) {
  if (SKIP_DIGEST.has(p)) continue;
  if (!menuHrefs.has(`${p}.html`)) warn(`${p}.html ana menüde yok`);
}

/* ── Service worker listesi ── */
if (existsSync(join(ROOT, "sw.js"))) {
  const sw = readFileSync(join(ROOT, "sw.js"), "utf8");
  for (const m of sw.matchAll(/"([a-z0-9+\/._-]+\.(?:html|js|css|m4a|png|svg|json))(?:\?v=[a-f0-9]+)?"/gi)) {
    if (!existsSync(join(ROOT, m[1]))) err(`sw.js: listede olmayan dosya ${m[1]}`);
  }
}

/* ── Defterler ── */
function loadDigest(slug) {
  const file = join(ROOT, "shared", "digest", `${slug}.js`);
  if (!existsSync(file)) return null;
  const sandbox = { window: {} };
  try {
    vm.runInNewContext(readFileSync(file, "utf8"), sandbox, { filename: file, timeout: 2000 });
  } catch (e) {
    err(`digest/${slug}.js: çalıştırılamadı: ${e.message}`);
    return null;
  }
  const d = sandbox.window.ACELYA_DIGEST?.[slug];
  if (!d) err(`digest/${slug}.js: window.ACELYA_DIGEST["${slug}"] tanımlı değil`);
  return d || null;
}

function checkHtml(where, value) {
  if (typeof value !== "string") return;
  // HTML'de etiket "<" ya da "</" işaretinden hemen sonra harfle başlar; "< Z" metindir
  for (const m of value.matchAll(/<\/?([a-zA-Z][a-zA-Z0-9]*)/g)) {
    if (!ALLOWED_TAGS.has(m[1].toLowerCase())) err(`${where}: izinsiz HTML etiketi <${m[1]}>`);
  }
  if (/\bTODO\b|lorem ipsum|\[\.\.\.\]/i.test(value)) err(`${where}: yer tutucu metin`);
  if (/[\u0302\u0304\u0305\u0307\u20d7]/.test(value)) {
    err(`${where}: birleşik harf üstü işaret (x̄, r̂, Q̇, p⃗) yazı tiplerinde kayıyor; <span class=ov>x</span>, <span class=hat>r</span> ya da <span class=vec>p</span> yaz`);
  }
}

function checkText(where, value, min, max) {
  if (typeof value !== "string" || !value.trim()) {
    err(`${where}: boş`);
    return;
  }
  checkHtml(where, value);
  const len = value.replace(/<[^>]+>/g, "").length;
  if (min && len < min) warn(`${where}: çok kısa (${len} karakter)`);
  if (max && len > max) warn(`${where}: çok uzun (${len} karakter)`);
}

function checkArray(where, value, min, max) {
  if (!Array.isArray(value)) {
    err(`${where}: dizi değil`);
    return false;
  }
  if (value.length < min) err(`${where}: en az ${min} öğe olmalı (${value.length})`);
  if (max && value.length > max) warn(`${where}: en fazla ${max} öğe önerilir (${value.length})`);
  return true;
}

let digestCount = 0;
const missingDigests = [];
for (const slug of pages) {
  if (SKIP_DIGEST.has(slug)) continue;
  if (ONLY && !ONLY.includes(slug)) continue;
  const s = html[slug];
  if (/data-stem-page=|class="[^"]*atlas-experience/.test(s)) continue;
  const d = loadDigest(slug);
  if (!d) {
    missingDigests.push(slug);
    continue;
  }
  digestCount++;
  const w = (k) => `digest/${slug}.js › ${k}`;
  if (d.slug !== slug) err(`${w("slug")}: "${d.slug}" ≠ "${slug}"`);
  checkText(w("title"), d.title, 8, 90);
  if (!FIELDS.has(d.field)) err(`${w("field")}: "${d.field}" tanımlı alanlardan değil`);
  if (!LEVELS.has(d.level)) err(`${w("level")}: "${d.level}" tanımlı düzeylerden değil`);
  if (!(Number.isFinite(d.minutes) && d.minutes >= 5 && d.minutes <= 90)) err(`${w("minutes")}: 5–90 arası sayı olmalı`);
  checkText(w("tagline"), d.tagline, 60, 240);
  checkText(w("hook"), d.hook, 60, 420);
  checkText(w("predict"), d.predict, 20, 220);
  // Oynatıcı, okurun gözlemini yazdığı anda koşula ait kareyi ve soruyu gösterir.
  for (const [name, item] of Object.entries(d.moments ?? {})) {
    const where = w("moments." + name);
    if (!Number.isInteger(item?.at) || item.at <= 0 || item.at >= 1000) err(where + ": ara kare 1–999 arasında olmalı");
    if (!item?.question?.endsWith?.("?")) err(where + ": gözlem sorusu soru işaretiyle bitmeli");
    if (typeof item?.description !== "string" || item.description.trim().length < 16) err(where + ": ara karenin açıklaması eksik");
  }
  checkText(w("transfer.prompt"), d.transfer?.prompt, 30, 400);
  checkText(w("transfer.answer"), d.transfer?.answer, 60, 650);
  checkText(w("bigIdea"), d.bigIdea, 40, 360);
  if (checkArray(w("story"), d.story, 2, 4)) d.story.forEach((p, i) => checkText(w(`story[${i}]`), p, 200, 1400));
  if (checkArray(w("core"), d.core, 3, 5)) {
    d.core.forEach((c, i) => {
      checkText(w(`core[${i}].heading`), c.heading, 4, 80);
      checkText(w(`core[${i}].body`), c.body, 150, 1200);
      if (c.formula !== undefined) checkHtml(w(`core[${i}].formula`), c.formula);
      if (c.formulaNote !== undefined) checkHtml(w(`core[${i}].formulaNote`), c.formulaNote);
    });
  }
  if (!d.lab || !checkArray(w("lab.experiments"), d.lab?.experiments, 3, 4)) err(`${w("lab")}: eksik`);
  else {
    // Uygulamaya ders menüsünün yanı sıra deney metninden de ulaşılabilmeli.
    for (const [tag] of s.matchAll(/<section\b[^>]*\bdata-lesson-workshop\b[^>]*>/gi)) {
      const id = tag.match(/\bid=["']([^"']+)["']/i)?.[1];
      const texts = [d.lab.intro, ...d.lab.experiments.flatMap(e => [e.predict, e.do, e.observe, e.explain])];
      const links = [...texts.join(" ").matchAll(/<a\b[^>]*\bhref=["']#([^"']+)["']/gi)];
      if (!id || !links.some(([, target]) => target === id)) err(w("lab") + ": atölye bağlantısı eksik #" + id);
    }
    if (d.lab.intro) checkHtml(w("lab.intro"), d.lab.intro);
    d.lab.experiments.forEach((e, i) => ["title", "predict", "do", "observe", "explain"].forEach((k) => checkText(w(`lab.experiments[${i}].${k}`), e[k], k === "title" ? 4 : 30, k === "title" ? 90 : 600)));
    d.lab.experiments.forEach((e, i) => {
      if (e.id === "deney-yeni-ornek") err(w(`lab.experiments[${i}].id`) + ": yeni örnek bağlantısı ayrılmıştır");
      if (e.id !== undefined && !/^deney-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id)) err(w(`lab.experiments[${i}].id`) + ": geçersiz deney bağlantısı");
    });
  }
  if (checkArray(w("wow"), d.wow, 3, 3)) d.wow.forEach((x, i) => { checkText(w(`wow[${i}].title`), x.title, 4, 80); checkText(w(`wow[${i}].body`), x.body, 80, 700); });
  if (!d.worked || !checkArray(w("worked.steps"), d.worked?.steps, 2, 6)) err(`${w("worked")}: eksik`);
  else { checkText(w("worked.prompt"), d.worked.prompt, 30, 500); d.worked.steps.forEach((st, i) => checkText(w(`worked.steps[${i}]`), st, 20, 500)); if (d.worked.result) checkHtml(w("worked.result"), d.worked.result); }
  if (checkArray(w("misconceptions"), d.misconceptions, 2, 4)) d.misconceptions.forEach((m, i) => { checkText(w(`misconceptions[${i}].myth`), m.myth, 10, 200); checkText(w(`misconceptions[${i}].truth`), m.truth, 40, 600); });
  if (checkArray(w("glossary"), d.glossary, 5, 8)) d.glossary.forEach((g, i) => { checkText(w(`glossary[${i}].term`), g.term, 2, 60); checkText(w(`glossary[${i}].definition`), g.definition, 20, 260); });
  if (!d.bridge?.body) err(`${w("bridge")}: eksik`);
  else {
    const body = Array.isArray(d.bridge.body) ? d.bridge.body : [d.bridge.body];
    body.forEach((p, i) => checkText(w(`bridge.body[${i}]`), p, 120, 1400));
    if (d.bridge.topics !== undefined) checkArray(w("bridge.topics"), d.bridge.topics, 2, 8);
  }
  if (checkArray(w("quiz"), d.quiz, 3, 3)) {
    d.quiz.forEach((q, i) => {
      checkText(w(`quiz[${i}].question`), q.question, 15, 300);
      if (!checkArray(w(`quiz[${i}].options`), q.options, 3, 4)) return;
      q.options.forEach((o, j) => checkText(w(`quiz[${i}].options[${j}]`), o, 2, 200));
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) err(`${w(`quiz[${i}].answer`)}: geçersiz indeks`);
      checkText(w(`quiz[${i}].explanation`), q.explanation, 30, 500);
    });
  }
  if (d.reasoning !== undefined && checkArray(w("reasoning"), d.reasoning, 1, 4)) {
    d.reasoning.forEach((item, i) => {
      checkText(w(`reasoning[${i}].title`), item.title, 4, 80);
      checkText(w(`reasoning[${i}].example`), item.example, 60, 650);
      checkText(w(`reasoning[${i}].prompt`), item.prompt, 30, 400);
      checkText(w(`reasoning[${i}].model`), item.model, 80, 800);
    });
  }
  if (checkArray(w("next"), d.next, 2, 4)) {
    d.next.forEach((n, i) => {
      if (!/^[a-z0-9+-]+\.html$/.test(n.href || "")) err(`${w(`next[${i}].href`)}: "${n.href}" biçimi yanlış`);
      else if (!existsSync(join(ROOT, n.href))) err(`${w(`next[${i}].href`)}: ${n.href} yok`);
      else if (n.href === `${slug}.html`) err(`${w(`next[${i}].href`)}: sayfa kendine bağlanıyor`);
      checkText(w(`next[${i}].title`), n.title, 3, 80);
      checkText(w(`next[${i}].why`), n.why, 20, 240);
    });
  }
  if (checkArray(w("sources"), d.sources, 2, 5)) {
    d.sources.forEach((src, i) => {
      checkText(w(`sources[${i}].title`), src.title, 4, 140);
      if (!SOURCE_PREFIXES.some((pre) => String(src.url || "").startsWith(pre))) err(`${w(`sources[${i}].url`)}: izinli alan adlarından değil: ${src.url}`);
      if (/openstax\.org\/books\//.test(src.url || "")) {
        if (/^https:\/\/openstax\.org\/books\/[\w-]+\/pages\/[\w-]+\/?(?:[#?].*)?$/.test(src.url)) openstaxSections++;
        else warn(`${w(`sources[${i}].url`)}: OpenStax bölüm adresinin biçimini doğrula`);
      }
    });
  }
  if (!d.revision) warn(`${w("revision")}: yok`);
}

if (missingDigests.length && !ONLY) {
  const msg = `Defteri olmayan sayfa: ${missingDigests.length} (${missingDigests.slice(0, 12).join(", ")}${missingDigests.length > 12 ? ", …" : ""})`;
  (REQUIRE_DIGESTS ? err : warn)(msg);
}

/* ── Rapor ── */
if (!QUIET) {
  console.log(`Sayfa: ${pages.length} · Defter: ${digestCount} · Uyarı: ${warnings.length} · Hata: ${errors.length}`);
  if (openstaxSections) console.log(`${openstaxSections} OpenStax bölüm atfı · yayınevi diziniyle çevrimiçi karşılaştırmak için npm run check:kaynak`);
  for (const w of warnings) console.log(`  ⚠ ${w}`);
}
for (const e of errors) console.log(`  ✗ ${e}`);
process.exit(errors.length ? 1 : 0);
