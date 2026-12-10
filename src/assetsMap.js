import logoImg from '../assets/img/SourceOnebg.png';
import heroBg from '../assets/img/hero-bg.jpg';

// Team images
import team1 from '../assets/img/Team/team1.jpeg';
import aboutTeam from '../assets/img/Team/about.jpeg';
import team4 from '../assets/img/Team/team4.jpeg';
import team2 from '../assets/img/Team/team2.jpeg';
import team7 from '../assets/img/Team/team7.jpg';
import team5 from '../assets/img/Team/team5.jpeg';

// Client logos
import zeptoLogo from '../assets/img/clients/Zepto.png';
import amazonLogo from '../assets/img/clients/Amazon_Logo_1.png';
import blinkitLogo from '../assets/img/clients/Blinkit_idCmcpCDCZ_1.png';
import johnDistilleriesLogo from '../assets/img/clients/john-distilleries.png';
import buildmetLogo from '../assets/img/clients/buildmet-fibres.png';
import waycoolLogo from '../assets/img/clients/waycool.png';
import udaanLogo from '../assets/img/clients/udaan.png';
import birlaLogo from '../assets/img/clients/birla.png';
import parleLogo from '../assets/img/clients/parle.png';
import sashiLogo from '../assets/img/clients/sashi.png';

export const PLAY_STORE_APP_URL =
  'https://play.google.com/store/apps/details?id=com.sourceone.app&pcampaignid=web_share';

export const IMAGES = {
  logo: logoImg,
  heroBg,
  team1,
  teamGallery: [
    { src: aboutTeam, alt: 'Sourceone Team' },
    { src: team4, alt: 'Sourceone Team' },
    { src: team2, alt: 'Sourceone Team' },
    { src: team7, alt: 'Sourceone Team' },
    { src: team5, alt: 'Sourceone Team' },
  ],
  clients: [
    { src: zeptoLogo, alt: 'Zepto' },
    { src: amazonLogo, alt: 'Amazon' },
    { src: blinkitLogo, alt: 'Blinkit' },
    { src: johnDistilleriesLogo, alt: 'John Distilleries' },
    { src: buildmetLogo, alt: 'Buildmet Fibres' },
    { src: waycoolLogo, alt: 'Waycool' },
    { src: udaanLogo, alt: 'Udaan' },
    { src: birlaLogo, alt: 'Birla' },
    { src: parleLogo, alt: 'Parle' },
    { src: sashiLogo, alt: 'Sashi' },
  ],
};
