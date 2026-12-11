import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './styles/main.scss'
import { ROUTES } from './constants/routes'
import MainLayout from './mainlayout/MainLayout'
import Home from './pages/Home'

// campus
import CampusMain from './pages/Campus/CampusMain'

// about
import CoreManagement from './pages/About/CoreManagement'
import SchoolOverview from './pages/About/SchoolOverview'
import CoreValue from './pages/About/CoreValue'
import LittleSecrets from './pages/About/LittleSecrets'
import Motto from './pages/About/Motto'
import Differences from './pages/About/Differences'
import Career from './pages/About/Career'

// admission
import AdmissionFaq from './pages/Admission/AdmissionFaq'
import AdmissionProcess from './pages/Admission/AdmissionProcess'
import FeesStructure from './pages/Admission/FeesStructure'
import EligibilityCriteria from './pages/Admission/EligibilityCriteria'
import Guidelines from './pages/Admission/Guidelines'
import SchoolGlance from './pages/Admission/SchoolGlance'
import EnquiryForm from './pages/Admission/EnquiryForm'
import Policy from './pages/Policy'
import EBrochure from './pages/Admission/EBrochur'

// Academics
import Curriculum from './pages/Academics/Curriculum'
import Faculty from './pages/Academics/Faculty'
import SchoolPodcast from './pages/Academics/SchoolPodcast'
import Highwriter from './pages/Academics/Highwriter'
import PrimarySchool from './pages/Academics/PrimarySchool'
import MiddleSchool from './pages/Academics/MiddleSchool'
import NurserySchool from './pages/Academics/NurserySchool'
import DelhiNcrSchool from './pages/Academics/DelhiNcr'
import SchoolNewsletter from './pages/Academics/SchoolNewsletter'

// School life
import SociallyActive from './pages/StudentLife/SociallyActive'
import Excursions from './pages/StudentLife/Excursions'
import Sports from './pages/StudentLife/Sports'
import ExperimentalLearning from './pages/StudentLife/ExperimentalLearning'
import ShapingYoundMind from './pages/StudentLife/ShapingYoungMind'
import Clan from './pages/StudentLife/Clan'
import Ncc from './pages/StudentLife/Ncc'
import BuildingGlobalCitizens from './pages/StudentLife/BuildingGlobalCitizens'
// Campus
import VideoGallery from './pages/Campus/VideoGallery'
import EventGallery from './pages/Campus/EventGallery'
import SchoolInfrastructure from './pages/Campus/SchoolInfrastructure'
import Location from './pages/Campus/Location'
import SafetySecurity from './pages/Campus/SafetySecurity'
import LabLibrary from './pages/Campus/LabLibrary'
import ContactUs from './pages/Campus/Contact'
import SchoolUniform from './pages/Campus/SchoolUniform'
import HealthCare from './pages/Campus/HealthCare'
import BlogList from './pages/Blog/BlogList'
import BlogView from './pages/Blog/BlogView'
import SchoolTransport from './pages/Campus/SchoolTransport'
import Error404 from './pages/System/NotFound'



function App() {

  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path="school-experience/:slug" element={<CampusMain />} />
          <Route path={ROUTES.POLICY} element={<Policy />} />
          {/* blog */}
          <Route path="/blogs" element={<BlogList />} />
          <Route path="/blogs/:slug" element={<BlogView />} />
          {/* Enquiry Form */}
          <Route path={ROUTES.ENQUIRY} element={<EnquiryForm slug="enquiry-form" />} />
          <Route path="/enquiry-form" element={<EnquiryForm slug="enquiry-form" />} />

          {/* About */}
          <Route path="/about" element={<SchoolOverview slug="school-overview" />} />
          <Route path={ROUTES.ABOUT("core-management")} element={<CoreManagement slug="core-management" />} />
          <Route path={ROUTES.ABOUT("school-overview")} element={<SchoolOverview slug="school-overview" />} />
          <Route path={ROUTES.ABOUT("core-value")} element={<CoreValue slug="core-value" />} />
          <Route path={ROUTES.ABOUT("little-secrets")} element={<LittleSecrets slug="little-secrets" />} />
          <Route path={ROUTES.ABOUT("motto")} element={<Motto slug="motto" />} />
          <Route path={ROUTES.ABOUT("differences")} element={<Differences slug="differences" />} />
          <Route path={ROUTES.ABOUT("career")} element={<Career slug="career" />} />
          <Route path="/about/:slug" element={<SchoolOverview />} />

          {/* Admission */}
          <Route path="/admission" element={<SchoolGlance slug="school-at-a-glance" />} />
          <Route path={ROUTES.ADMISSION("admission-faq")} element={<AdmissionFaq slug="admission-faq" />} />
          <Route path={ROUTES.ADMISSION("admission-process")} element={<AdmissionProcess slug="admission-process" />} />
          <Route path={ROUTES.ADMISSION("e-brochure")} element={<EBrochure slug="e-brochure" />} />
          <Route path={ROUTES.ADMISSION("fee-structure")} element={<FeesStructure slug="fee-structure" />} />
          <Route path={ROUTES.ADMISSION("school-at-a-glance")} element={<SchoolGlance slug="school-at-a-glance" />} />
          <Route path={ROUTES.ADMISSION("eligibility-criteria")} element={<EligibilityCriteria slug="eligibility-criteria" />} />
          <Route path={ROUTES.ADMISSION("policy-guidelines")} element={<Guidelines slug="policy-guidelines" />} />
          <Route path={ROUTES.ADMISSION("enquiry-form")} element={<EnquiryForm slug="enquiry-form" />} />
          <Route path="/admission/:slug" element={<SchoolGlance />} />

          {/* Academics */}
          <Route path="/academics" element={<Curriculum slug="curriculum" />} />
          <Route path={ROUTES.ACADEMICS("curriculum")} element={<Curriculum slug="curriculum" />} />
          <Route path={ROUTES.ACADEMICS("faculty")} element={<Faculty slug="faculty" />} />
          <Route path={ROUTES.ACADEMICS("school-podcast")} element={<SchoolPodcast slug="school-podcast" />} />
          <Route path={ROUTES.ACADEMICS("school-highwriter")} element={<Highwriter slug="school-highwriter" />} />
          <Route path={ROUTES.ACADEMICS("middle-school")} element={<MiddleSchool slug="middle-school" />} />
          <Route path={ROUTES.ACADEMICS("primary-school")} element={<PrimarySchool slug="primary-school" />} />
          <Route path={ROUTES.ACADEMICS("nursery-school")} element={<NurserySchool slug="nursery-school" />} />
          <Route path={ROUTES.ACADEMICS("delhi-ncr")} element={<DelhiNcrSchool slug="delhi-ncr" />} />
          <Route path={ROUTES.ACADEMICS("school-newsletter")} element={<SchoolNewsletter slug="school-newsletter" />} />
          {/* Standalone Newsletter Page */}
          <Route path="/academics/:slug" element={<Curriculum />} />

          {/* Student Life */}
          <Route path="/student-life" element={<ExperimentalLearning slug="experimental-learning" />} />
          <Route path={ROUTES.STUDENT_LIFE("experimental-learning")} element={<ExperimentalLearning slug="experimental-learning" />} />
          <Route path={ROUTES.STUDENT_LIFE("socially-active")} element={<SociallyActive slug="socially-active" />} />
          <Route path={ROUTES.STUDENT_LIFE("excursions")} element={<Excursions slug="excursions" />} />
          <Route path={ROUTES.STUDENT_LIFE("sports")} element={<Sports slug="sports" />} />
          <Route path={ROUTES.STUDENT_LIFE("shaping-young-minds")} element={<ShapingYoundMind slug="shaping-young-minds" />} />
          <Route path={ROUTES.STUDENT_LIFE("clan")} element={<Clan slug="clan" />} />
          <Route path={ROUTES.STUDENT_LIFE("ncc")} element={<Ncc slug="ncc" />} />
          <Route path={ROUTES.STUDENT_LIFE("building-global-citizens")} element={<BuildingGlobalCitizens slug="building-global-citizens" />} />
          <Route path="/student-life/:slug" element={<ExperimentalLearning />} />

          {/* Campus */}
          <Route path="/campus" element={<CampusMain slug="school-experience" />} />
          <Route path={ROUTES.CAMPUS("video-gallery")} element={<VideoGallery slug="video-gallery" />} />
          <Route path={ROUTES.CAMPUS("event-gallery")} element={<EventGallery slug="event-gallery" />} />
          <Route path={ROUTES.CAMPUS("school-infrastructure")} element={<SchoolInfrastructure slug="school-infrastructure" />} />
          <Route path={ROUTES.CAMPUS("location")} element={<Location slug="location" />} />
          <Route path={ROUTES.CAMPUS("safety-security")} element={<SafetySecurity slug="safety-security" />} />
          <Route path={ROUTES.CAMPUS("lab-library")} element={<LabLibrary slug="lab-library" />} />
          <Route path={ROUTES.CAMPUS("school-uniform")} element={<SchoolUniform slug="school-uniform" />} />
          <Route path={ROUTES.CAMPUS("health-care")} element={<HealthCare slug="health-care" />} />
          <Route path={ROUTES.CAMPUS("contact")} element={<ContactUs slug="contact" />} />
          <Route path={ROUTES.CAMPUS("school-transport")} element={<SchoolTransport slug="school-transport" />} />
          <Route path="/campus/:slug" element={<CampusMain />} />

          {/* Error 404 */}
          <Route path={ROUTES.NOT_FOUND} element={<Error404 />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}

export default App
