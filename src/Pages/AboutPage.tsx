import { type FC } from 'react'

const AboutPage: FC = () => {
  return (
    <div className="w-full h-[2452px] bg-white overflow-hidden relative">      
      {/* Hero Section */}
      <div className="flex w-full items-start gap-16 overflow-hidden absolute left-0 top-20 h-[842px]">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/dc55fe06f5f7ff798029248aee9faa6e2ad87269?width=2880" 
          alt="hero section" 
          className="flex w-full items-start gap-16 overflow-hidden h-[842px] object-cover"
        />
      </div>

      {/* Metrics Section */}
      <div className="flex w-full flex-col justify-center items-center gap-[60px] overflow-hidden absolute left-0 top-[922px] h-[632px]">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/b8ebac30af613a204bf425bb4a3196212ebca53a?width=2880" 
          alt="metrics" 
          className="flex w-full flex-col justify-center items-center gap-[60px] overflow-hidden h-[632px] object-cover"
        />
      </div>

      {/* Testimonial Section */}
      <div className="flex w-full flex-col justify-center items-center gap-10 overflow-hidden absolute left-0 top-[1554px] h-[720px]">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/fde42291b66a075c92f622ab5991fabd1a4d33f8?width=2880" 
          alt="testimonial" 
          className="flex w-full flex-col justify-center items-center gap-10 overflow-hidden h-[720px] object-cover"
        />
      </div>

      {/* Footer */}
      <div className="flex w-full flex-col items-center gap-10 overflow-hidden absolute left-0 top-[2274px] h-[178px]">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/685c7c2d0f672f1cfb57ed2cbda7988311c5d6f8?width=2880" 
          alt="Footer" 
          className="flex w-full flex-col items-center gap-10 overflow-hidden h-[178px] object-cover"
        />
      </div>
    </div>
  )
}

export default AboutPage
