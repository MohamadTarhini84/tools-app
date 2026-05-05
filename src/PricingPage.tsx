import { type FC, useState } from 'react'

const PricingPage: FC = () => {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <div className="w-[1440px] h-[1281px] bg-white overflow-hidden relative">
      {/* Navbar */}
      <div className="w-[1440px] h-20 px-20 flex justify-between items-center bg-[#0F172A] overflow-hidden absolute left-0 top-0">
        {/* Logo */}
        <svg width="97" height="30" viewBox="0 0 97 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 overflow-hidden relative">
          <g clipPath="url(#clip0_23_306)">
            <path d="M9.17383 5.86094C14.5806 5.86094 17.127 10.3265 17.127 15.524C17.1268 20.7213 14.5805 25.1861 9.17383 25.1861C6.66235 25.1861 4.74372 24.1395 3.69727 22.1861V29.9996H0V6.27989H3.45312L3.55762 9.03574C4.56919 6.97771 6.52283 5.86098 9.17383 5.86094ZM25.7148 5.86094C30.5286 5.86094 33.4941 8.44234 33.4941 13.7096V24.7672H30.1797L30.0752 21.9772C29.2728 23.6863 27.145 25.1164 24.1104 25.1861C20.4129 25.1513 17.4826 23.1629 17.4824 19.8492C17.4824 16.1169 20.2731 15.07 24.3193 14.3375L29.7959 13.2906C29.7958 10.291 28.2263 8.86094 25.7148 8.86094C23.622 8.86097 22.0876 10.1516 21.6689 12.0699L17.7969 11.8258C18.5295 8.16327 21.5639 5.86096 25.7148 5.86094ZM79.8467 17.023C79.8467 20.302 80.8234 22.0816 83.335 22.0816C85.9859 22.0816 87.6602 20.3019 87.6602 17.023V6.27989H91.3574V24.7672H87.9043L87.8691 21.733C86.8575 24.1744 84.765 25.186 82.3584 25.1861C78.2771 25.1861 76.1494 22.2208 76.1494 18.1744V6.27989H79.8467V17.023ZM40.0254 24.7672H36.3281V0.000591278H40.0254V24.7672ZM62.0244 5.86094C65.7566 5.86115 67.9893 8.37299 67.9893 12.8727V24.7672H64.291V14.024C64.291 10.7451 63.1398 8.96543 61.0469 8.96543C58.396 8.96559 56.9307 10.815 56.9307 14.024V24.7672H53.4424V14.024C53.4424 10.8148 52.2563 8.96543 50.1982 8.96543C47.5823 8.96565 46.083 10.815 46.083 14.024V24.7672H42.3848V6.27989H45.7686L45.8389 9.31406C46.7459 7.11681 48.6291 5.86101 51.1055 5.86094C53.7565 5.86094 55.6752 7.25624 56.4775 9.69785C57.3148 7.22134 59.2339 5.86094 62.0244 5.86094ZM96.8848 24.6236H93.2568V6.0836H96.8848V24.6236ZM25.9238 16.8141C23.3776 17.3024 21.3194 17.4073 21.3193 19.8141C21.3193 21.1744 22.5056 22.5697 24.9473 22.4303C27.703 22.3256 29.8662 20.3723 29.8662 17.0934V16.0816L25.9238 16.8141ZM8.30176 9.03574C4.88337 9.03585 3.38379 12.2102 3.38379 15.524C3.38394 18.8377 4.88354 22.0112 8.30176 22.0113C11.7899 22.0113 13.2547 18.9075 13.2549 15.524C13.2549 12.1753 11.7551 9.03574 8.30176 9.03574Z" fill="white"/>
          </g>
          <defs>
            <clipPath id="clip0_23_306">
              <rect width="97" height="30" fill="white"/>
            </clipPath>
          </defs>
        </svg>

        {/* Navigation Links */}
        <div className="flex items-center gap-8 absolute" style={{ right: '564px', top: '30px' }}>
          <div className="text-white font-inter text-sm font-medium leading-5 tracking-[-0.2px] relative">
            About
          </div>
          <div className="text-white font-inter text-sm font-medium leading-5 tracking-[-0.2px] relative">
            Tools
          </div>
          <div className="text-white font-inter text-sm font-medium leading-5 tracking-[-0.2px] relative">
            Pricing
          </div>
          <div className="text-white font-inter text-sm font-medium leading-5 tracking-[-0.2px] relative">
            Help
          </div>
          <div className="text-white font-inter text-sm font-medium leading-5 tracking-[-0.2px] relative">
            Blog
          </div>
        </div>

        {/* Login Button */}
        <button className="flex py-[10px] px-5 pr-4 justify-center items-center gap-1 rounded-[999px] bg-white relative">
          <span className="text-black font-inter text-base font-medium leading-6 tracking-[-0.3px] relative">
            Log In
          </span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative">
            <path d="M17.3172 10.4422L11.6922 16.0672C11.5749 16.1845 11.4159 16.2503 11.25 16.2503C11.0841 16.2503 10.9251 16.1845 10.8078 16.0672C10.6905 15.9499 10.6247 15.7909 10.6247 15.625C10.6247 15.4591 10.6905 15.3001 10.8078 15.1828L15.3664 10.625H3.125C2.95924 10.625 2.80027 10.5592 2.68306 10.4419C2.56585 10.3247 2.5 10.1658 2.5 10C2.5 9.83424 2.56585 9.67527 2.68306 9.55806C2.80027 9.44085 2.95924 9.375 3.125 9.375H15.3664L10.8078 4.81719C10.6905 4.69991 10.6247 4.54085 10.6247 4.375C10.6247 4.20915 10.6905 4.05009 10.8078 3.93281C10.9251 3.81554 11.0841 3.74965 11.25 3.74965C11.4159 3.74965 11.5749 3.81554 11.6922 3.93281L17.3172 9.55781C17.3753 9.61586 17.4214 9.68479 17.4529 9.76066C17.4843 9.83654 17.5005 9.91787 17.5005 10C17.5005 10.0821 17.4843 10.1635 17.4529 10.2393C17.4214 10.3152 17.3753 10.3841 17.3172 10.4422Z" fill="black"/>
          </svg>
        </button>
      </div>

      {/* Pricing Section with 3 cards */}
      <div className="w-[1440px] h-[1031px] flex flex-col items-start bg-[#0F172A] absolute left-0 top-20">
        {/* Pricing Header */}
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/dc5dfa6430ca0a5db90a0f332c60badc6e5ecd82?width=2880" 
          alt="Pricing header" 
          className="flex flex-col justify-center items-center gap-10 self-stretch overflow-hidden relative"
        />
        
        {/* Pricing Cards */}
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/136c28014f1cc4f79b2f04c1e0877c233617e7c2?width=2880" 
          alt="Pricing cards" 
          className="flex flex-col justify-center items-center gap-20 self-stretch overflow-hidden relative"
        />
      </div>

      {/* Footer */}
      <img 
        src="https://api.builder.io/api/v1/image/assets/TEMP/285e3458b12431bb48c6af9fa43a9bd8a8039e49?width=2880" 
        alt="Footer" 
        className="flex w-[1440px] flex-col items-center gap-10 overflow-hidden absolute left-0 top-[1103px] h-[178px]"
      />
    </div>
  )
}

export default PricingPage
