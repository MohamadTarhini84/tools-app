import { type FC } from 'react'

const ContactPage: FC = () => {
  return (
    <div className="w-[1440px] h-[2686px] bg-white overflow-hidden relative">     
      {/* Contact Hero Section */}
      <section className="flex w-[1440px] h-[858px] px-28 py-28 flex-col justify-center items-center gap-[50px] bg-[#0F172A] overflow-hidden absolute left-0 top-[70px]">
        <div className="flex flex-col items-center gap-3 self-stretch">
          <div className="flex w-[830px] flex-col items-center gap-3">
            <div className="text-[#1380EF] font-dm-mono text-sm font-normal leading-5 tracking-[1.3px] uppercase">
              Contact us
            </div>
            <h1 className="self-stretch text-white text-center font-inter text-[40px] font-medium leading-[120%] tracking-[-1.5px]">
              How can we help you?
            </h1>
            <p className="self-stretch text-white text-center font-inter text-base font-normal leading-[150%] tracking-[-0.3px]">
              We're here to help. Reach out to learn more about Tools.
            </p>
          </div>
        </div>

        <div className="flex w-[792px] h-[385px] p-2 flex-col justify-center items-center gap-2 flex-shrink-0 rounded-3xl bg-[#121212] overflow-hidden">
          <svg width="176" height="58" viewBox="0 0 176 58" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
            <circle cx="29" cy="29" r="29" fill="#242424"/>
            <path d="M83.4062 0.77063L116.003 57.2293H50.8098L83.4062 0.77063Z" fill="#242424"/>
            <rect x="118.876" y="0.718994" width="57.0413" height="56.562" fill="#242424"/>
          </svg>
        </div>

        <div className="flex flex-col items-center gap-3 self-stretch">
          <div className="flex w-[830px] flex-col items-center gap-3">
            <div className="flex w-[778px] h-[141px] flex-col justify-center text-[#D9D9D9] text-center font-inter text-base font-normal leading-[150%] tracking-[-0.3px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam a porta urna. Orci varius natoque penatibus et magnis dis parturient montes, oreet.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam a porta urna. Orci varius natoque penatibus et magnis dis parturientmontes, nascetur ridiculus mus
            </div>
            <button className="flex py-[10px] px-5 justify-center items-center gap-1 rounded-full bg-white">
              <div className="text-black font-inter text-base font-medium leading-6 tracking-[-0.3px]">
                Send a message
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <div className="flex w-[1440px] h-[732px] flex-col justify-center items-center gap-10 overflow-hidden absolute left-0 top-[928px]">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/28a4aa5cd052bf9fab6114d72670e5920c29ecd1?width=2880" 
          alt="FAQ" 
          className="flex w-[1440px] h-[732px] flex-col justify-center items-center gap-10 overflow-hidden"
        />
      </div>

      {/* Blog Trigger Section */}
      <div className="flex w-[1440px] h-[859px] flex-col justify-center items-center gap-20 overflow-hidden absolute left-0 top-[1660px]">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/c2c0231954ed2b55faf03c74079c080f4f4bdd07?width=2880" 
          alt="blog trigger" 
          className="flex w-[1440px] h-[859px] flex-col justify-center items-center gap-20 overflow-hidden"
        />
      </div>

      {/* Footer */}
      <div className="flex w-[1440px] flex-col items-center gap-10 overflow-hidden absolute left-0 top-[2508px] h-[178px]">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/285e3458b12431bb48c6af9fa43a9bd8a8039e49?width=2880" 
          alt="Footer" 
          className="flex w-[1440px] flex-col items-center gap-10 overflow-hidden h-[178px]"
        />
      </div>
    </div>
  )
}

export default ContactPage
