import { type FC } from 'react'

const HomePage: FC = () => {
  return (
    <div className="bg-[#0F172A] min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="w-full px-20 py-32 bg-[#0F172A]">
        <div className="flex items-start gap-16">
          <h1 className="w-[652px] text-white font-inter text-[56px] font-medium leading-[120%] tracking-[-2px]">
            One Platform.
            <br />
            Dozens of Online Tools.
          </h1>

          <div className="flex-1 flex flex-col items-start gap-16">
            <div className="flex flex-col items-start gap-5 self-stretch">
              <p className="text-[#D9D9D9] font-inter text-base font-normal leading-[150%] tracking-[-0.3px] self-stretch">
                Work faster, save time, and get things done with our collection of powerful online tools for PDFs, images, text, productivity, coding, and more.
                <br /><br />
                Your everyday tasks made simple. Whether you're editing documents, compressing images, generating random data, fixing PDFs, cleaning text, or processing batches — everything you need is right here in one place.
              </p>

              <div className="flex items-center gap-2">
                <button className="flex py-[10px] px-5 justify-center items-center gap-1 rounded-full bg-white">
                  <span className="text-black font-inter text-base font-medium leading-6 tracking-[-0.3px]">
                    Get started
                  </span>
                </button>
                <button className="flex py-[10px] px-5 justify-center items-center gap-1 rounded-full bg-[#1380EF]">
                  <span className="text-[#E2E2E2] font-inter text-base font-medium leading-6 tracking-[-0.3px]">
                    Contact us
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-start gap-8 self-stretch">
              <div className="flex flex-col items-start gap-2 flex-1">
                <div className="flex items-center gap-2 self-stretch">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 3.75C10.22 3.75 8.47991 4.27784 6.99987 5.26677C5.51983 6.25571 4.36628 7.66131 3.68509 9.30585C3.0039 10.9504 2.82567 12.76 3.17294 14.5058C3.5202 16.2516 4.37737 17.8553 5.63604 19.114C6.89472 20.3726 8.49836 21.2298 10.2442 21.5771C11.99 21.9243 13.7996 21.7461 15.4442 21.0649C17.0887 20.3837 18.4943 19.2302 19.4832 17.7501C20.4722 16.2701 21 14.53 21 12.75C20.9973 10.3639 20.0482 8.07629 18.361 6.38905C16.6737 4.70182 14.3861 3.75273 12 3.75ZM16.2806 9.53063L12.5306 13.2806C12.4609 13.3503 12.3782 13.4056 12.2872 13.4433C12.1961 13.481 12.0986 13.5004 12 13.5004C11.9015 13.5004 11.8039 13.481 11.7128 13.4433C11.6218 13.4056 11.5391 13.3503 11.4694 13.2806C11.3997 13.2109 11.3444 13.1282 11.3067 13.0372C11.269 12.9461 11.2496 12.8485 11.2496 12.75C11.2496 12.6515 11.269 12.5539 11.3067 12.4628C11.3444 12.3718 11.3997 12.2891 11.4694 12.2194L15.2194 8.46938C15.2891 8.39969 15.3718 8.34442 15.4628 8.30671C15.5539 8.26899 15.6515 8.24958 15.75 8.24958C15.8486 8.24958 15.9461 8.26899 16.0372 8.30671C16.1282 8.34442 16.2109 8.39969 16.2806 8.46938C16.3503 8.53906 16.4056 8.62178 16.4433 8.71283C16.481 8.80387 16.5004 8.90145 16.5004 9C16.5004 9.09855 16.481 9.19613 16.4433 9.28717C16.4056 9.37822 16.3503 9.46094 16.2806 9.53063ZM9 1.5C9 1.30109 9.07902 1.11032 9.21967 0.96967C9.36033 0.829018 9.55109 0.75 9.75 0.75H14.25C14.4489 0.75 14.6397 0.829018 14.7803 0.96967C14.921 1.11032 15 1.30109 15 1.5C15 1.69891 14.921 1.88968 14.7803 2.03033C14.6397 2.17098 14.4489 2.25 14.25 2.25H9.75C9.55109 2.25 9.36033 2.17098 9.21967 2.03033C9.07902 1.88968 9 1.69891 9 1.5Z" fill="#E2E2E2"/>
                  </svg>
                  <span className="text-white font-inter text-xl font-medium leading-[140%] tracking-[-0.5px]">
                    Time Efficient
                  </span>
                </div>
                <p className="text-[#D9D9D9] font-inter text-sm font-normal leading-[150%] tracking-[-0.2px] self-stretch">
                  Get More Done in Less Time
                </p>
              </div>

              <div className="flex flex-col items-start gap-2 flex-1">
                <div className="flex items-center gap-2 self-stretch">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 6.75H19.5V6C19.5 5.40326 19.2629 4.83097 18.841 4.40901C18.419 3.98705 17.8467 3.75 17.25 3.75H3.75C3.15326 3.75 2.58097 3.98705 2.15901 4.40901C1.73705 4.83097 1.5 5.40326 1.5 6V15C1.5 15.5967 1.73705 16.169 2.15901 16.591C2.58097 17.0129 3.15326 17.25 3.75 17.25H14.25V18C14.25 18.5967 14.4871 19.169 14.909 19.591C15.331 20.0129 15.9033 20.25 16.5 20.25H21C21.5967 20.25 22.169 20.0129 22.591 19.591C23.0129 19.169 23.25 18.5967 23.25 18V9C23.25 8.40326 23.0129 7.83097 22.591 7.40901C22.169 6.98705 21.5967 6.75 21 6.75ZM21.75 18C21.75 18.1989 21.671 18.3897 21.5303 18.5303C21.3897 18.671 21.1989 18.75 21 18.75H16.5C16.3011 18.75 16.1103 18.671 15.9697 18.5303C15.829 18.3897 15.75 18.1989 15.75 18V9C15.75 8.80109 15.829 8.61032 15.9697 8.46967C16.1103 8.32902 16.3011 8.25 16.5 8.25H21C21.1989 8.25 21.3897 8.32902 21.5303 8.46967C21.671 8.61032 21.75 8.80109 21.75 9V18ZM12.75 19.5C12.75 19.6989 12.671 19.8897 12.5303 20.0303C12.3897 20.171 12.1989 20.25 12 20.25H8.25C8.05109 20.25 7.86032 20.171 7.71967 20.0303C7.57902 19.8897 7.5 19.6989 7.5 19.5C7.5 19.3011 7.57902 19.1103 7.71967 18.9697C7.86032 18.829 8.05109 18.75 8.25 18.75H12C12.1989 18.75 12.3897 18.829 12.5303 18.9697C12.671 19.1103 12.75 19.3011 12.75 19.5ZM20.25 10.5C20.25 10.6989 20.171 10.8897 20.0303 11.0303C19.8897 11.171 19.6989 11.25 19.5 11.25H18C17.8011 11.25 17.6103 11.171 17.4697 11.0303C17.329 10.8897 17.25 10.6989 17.25 10.5C17.25 10.3011 17.329 10.1103 17.4697 9.96967C17.6103 9.82902 17.8011 9.75 18 9.75H19.5C19.6989 9.75 19.8897 9.82902 20.0303 9.96967C20.171 10.1103 20.25 10.3011 20.25 10.5Z" fill="#E2E2E2"/>
                  </svg>
                  <span className="text-white font-inter text-xl font-medium leading-[140%] tracking-[-0.5px]">
                    Stress Free
                  </span>
                </div>
                <p className="text-[#D9D9D9] font-inter text-sm font-normal leading-[150%] tracking-[-0.2px] self-stretch">
                  Simplify Your Daily Workflow
                </p>
              </div>

              <div className="flex flex-col items-start gap-2 flex-1">
                <div className="flex items-center gap-2 self-stretch">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.25 3.75V3C11.25 2.80109 11.329 2.61032 11.4697 2.46967C11.6103 2.32902 11.8011 2.25 12 2.25C12.1989 2.25 12.3897 2.32902 12.5303 2.46967C12.671 2.61032 12.75 2.80109 12.75 3V3.75C12.75 3.94891 12.671 4.13968 12.5303 4.28033C12.3897 4.42098 12.1989 4.5 12 4.5C11.8011 4.5 11.6103 4.42098 11.4697 4.28033C11.329 4.13968 11.25 3.94891 11.25 3.75ZM12 6C10.8133 6 9.65327 6.35189 8.66658 7.01118C7.67988 7.67047 6.91085 8.60754 6.45672 9.7039C6.0026 10.8003 5.88378 12.0067 6.11529 13.1705C6.3468 14.3344 6.91824 15.4035 7.75736 16.2426C8.59647 17.0818 9.66557 17.6532 10.8295 17.8847C11.9933 18.1162 13.1997 17.9974 14.2961 17.5433C15.3925 17.0892 16.3295 16.3201 16.9888 15.3334C17.6481 14.3467 18 13.1867 18 12C17.9983 10.4092 17.3656 8.88412 16.2407 7.75928C15.1159 6.63444 13.5908 6.00174 12 6ZM5.46938 6.53063C5.61011 6.67136 5.80098 6.75042 6 6.75042C6.19902 6.75042 6.38989 6.67136 6.53063 6.53063C6.67136 6.38989 6.75042 6.19902 6.75042 6C6.75042 5.80098 6.67136 5.61011 6.53063 5.46938L5.78062 4.71938C5.63989 4.57864 5.44902 4.49958 5.25 4.49958C5.05098 4.49958 4.86011 4.57864 4.71938 4.71938C4.57864 4.86011 4.49958 5.05098 4.49958 5.25C4.49958 5.44902 4.57864 5.63989 4.71938 5.78062L5.46938 6.53063ZM5.46938 17.4694L4.71938 18.2194C4.57864 18.3601 4.49958 18.551 4.49958 18.75C4.49958 18.949 4.57864 19.1399 4.71938 19.2806C4.86011 19.4214 5.05098 19.5004 5.25 19.5004C5.44902 19.5004 5.63989 19.4214 5.78062 19.2806L6.53063 18.5306C6.60031 18.4609 6.65558 18.3782 6.6933 18.2872C6.73101 18.1961 6.75042 18.0985 6.75042 18C6.75042 17.9015 6.73101 17.8039 6.6933 17.7128C6.65558 17.6218 6.60031 17.5391 6.53063 17.4694C6.46094 17.3997 6.37822 17.3444 6.28717 17.3067C6.19613 17.269 6.09855 17.2496 6 17.2496C5.90145 17.2496 5.80387 17.269 5.71283 17.3067C5.62178 17.3444 5.53906 17.3997 5.46938 17.4694ZM18 6.75C18.0985 6.75008 18.1961 6.73074 18.2871 6.6931C18.3782 6.65546 18.4609 6.60025 18.5306 6.53063L19.2806 5.78062C19.4214 5.63989 19.5004 5.44902 19.5004 5.25C19.5004 5.05098 19.4214 4.86011 19.2806 4.71938C19.1399 4.57864 18.949 4.49958 18.75 4.49958C18.551 4.49958 18.3601 4.57864 18.2194 4.71938L17.4694 5.46938C17.3644 5.57427 17.2928 5.70796 17.2639 5.85352C17.2349 5.99908 17.2497 6.14998 17.3065 6.28709C17.3633 6.42421 17.4596 6.54139 17.583 6.62379C17.7065 6.70619 17.8516 6.75012 18 6.75ZM18.5306 17.4694C18.3899 17.3286 18.199 17.2496 18 17.2496C17.801 17.2496 17.6101 17.3286 17.4694 17.4694C17.3286 17.6101 17.2496 17.801 17.2496 18C17.2496 18.199 17.3286 18.3899 17.4694 18.5306L18.2194 19.2806C18.2891 19.3503 18.3718 19.4056 18.4628 19.4433C18.5539 19.481 18.6515 19.5004 18.75 19.5004C18.8485 19.5004 18.9461 19.481 19.0372 19.4433C19.1282 19.4056 19.2109 19.3503 19.2806 19.2806C19.3503 19.2109 19.4056 19.1282 19.4433 19.0372C19.481 18.9461 19.5004 18.8485 19.5004 18.75C19.5004 18.6515 19.481 18.5539 19.4433 18.4628C19.4056 18.3718 19.3503 18.2891 19.2806 18.2194L18.5306 17.4694ZM3.75 11.25H3C2.80109 11.25 2.61032 11.329 2.46967 11.4697C2.32902 11.6103 2.25 11.8011 2.25 12C2.25 12.1989 2.32902 12.3897 2.46967 12.5303C2.61032 12.671 2.80109 12.75 3 12.75H3.75C3.94891 12.75 4.13968 12.671 4.28033 12.5303C4.42098 12.3897 4.5 12.1989 4.5 12C4.5 11.8011 4.42098 11.6103 4.28033 11.4697C4.13968 11.329 3.94891 11.25 3.75 11.25ZM12 19.5C11.8011 19.5 11.6103 19.579 11.4697 19.7197C11.329 19.8603 11.25 20.0511 11.25 20.25V21C11.25 21.1989 11.329 21.3897 11.4697 21.5303C11.6103 21.671 11.8011 21.75 12 21.75C12.1989 21.75 12.3897 21.671 12.5303 21.5303C12.671 21.3897 12.75 21.1989 12.75 21V20.25C12.75 20.0511 12.671 19.8603 12.5303 19.7197C12.3897 19.579 12.1989 19.5 12 19.5ZM21 11.25H20.25C20.0511 11.25 19.8603 11.329 19.7197 11.4697C19.579 11.6103 19.5 11.8011 19.5 12C19.5 12.1989 19.579 12.3897 19.7197 12.5303C19.8603 12.671 20.0511 12.75 20.25 12.75H21C21.1989 12.75 21.3897 12.671 21.5303 12.5303C21.671 12.3897 21.75 12.1989 21.75 12C21.75 11.8011 21.671 11.6103 21.5303 11.4697C21.3897 11.329 21.1989 11.25 21 11.25Z" fill="#E2E2E2"/>
                  </svg>
                  <span className="text-white font-inter text-xl font-medium leading-[140%] tracking-[-0.5px]">
                    Pro Results
                  </span>
                </div>
                <p className="text-[#D9D9D9] font-inter text-sm font-normal leading-[150%] tracking-[-0.2px] self-stretch">
                  Reduce Errors and Improve Accuracy
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Items Bento Grid - Using placeholder image */}
      <section className="w-full flex flex-col justify-center items-center gap-[50px] h-[1236px]">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/2071bbc66ae8acb8f64526405b85e51742c07794?width=2880" 
          alt="5 items bento grid" 
          className="w-full max-w-[1440px] h-[1236px] object-cover"
        />
      </section>

      {/* Testimonials Section */}
      <section className="w-full px-20 pt-20 pb-20 flex flex-col justify-center items-center gap-20 bg-[#0F172A] h-[888px]">
        <div className="flex flex-col justify-center items-center gap-3">
          <div className="text-[#1380EF] text-center font-dm-mono text-sm font-normal leading-5 tracking-[1.3px] uppercase">
            Testimonials
          </div>
          <h2 className="text-white text-center font-inter text-[40px] font-medium leading-[120%] tracking-[-1.5px]">
            Our customer reviews
          </h2>
          <p className="text-white text-center font-inter text-base font-normal leading-[150%] tracking-[-0.3px]">
            See what users are saying about their experience with us.
          </p>
        </div>

        <div className="flex max-w-[1684px] w-full items-center gap-2 overflow-x-auto">
          {[
            {
              quote: '"Palm UI made designing websites so much faster. The layouts are clean, modern, and easy to customize. Highly recommended!"',
              avatar: "https://api.builder.io/api/v1/image/assets/TEMP/4cfbf19eb54652bdb762b321ad15d642ca8be820?width=64",
              name: "Alex Carte",
              title: "Product Designer, Google"
            },
            {
              quote: '"Palm UI saved us weeks of design work. The components are beautifully crafted and easy to plug in."',
              avatar: "https://api.builder.io/api/v1/image/assets/TEMP/51e636307b3681ddae2975e8fab60f68b2fa766e?width=64",
              name: "Alex Carter",
              title: "Product Designer, Base"
            },
            {
              quote: '"I\'ve tried dozens of UI kits—this is by far the cleanest and most versatile one yet.""I\'ve tried dozens of UI kits—this is by far the cleanest and most versatile one yet."',
              avatar: "https://api.builder.io/api/v1/image/assets/TEMP/f3e0c39b12b3bbab206d5faf5d00ccd31daf9950?width=64",
              name: "Samantha Lee",
              title: "Product Designer, Nova"
            },
            {
              quote: '"The design quality is top-tier. It gave our MVP a polished feel right from day one."',
              avatar: "https://api.builder.io/api/v1/image/assets/TEMP/445ce6c7f21d728f3c7901205b24e4b02844d70c?width=64",
              name: "Jordan Kim",
              title: "Frontend Engineer, Atlas"
            },
            {
              quote: '"It\'s rare to find a kit that works perfectly out of the box. Palm UI just gets it right."',
              avatar: "https://api.builder.io/api/v1/image/assets/TEMP/86f8c63cf85304c307d5c901ecbc0e7984286a21?width=64",
              name: "Daniel White",
              title: "Head of Design, Frameworks"
            }
          ].map((testimonial, index) => (
            <div 
              key={index}
              className="flex h-[420px] p-8 flex-col justify-between items-start flex-1 rounded-3xl bg-[#18315A]"
            >
              <p className="self-stretch text-white font-inter text-base font-normal leading-[150%] tracking-[-0.3px]">
                {testimonial.quote}
              </p>
              <div className="flex items-center gap-3">
                <img 
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-8 h-8 rounded-full"
                />
                <div className="flex flex-col items-start">
                  <div className="text-white text-center font-inter text-base font-medium leading-[150%] tracking-[-0.3px]">
                    {testimonial.name}
                  </div>
                  <div className="text-[#1380EF] text-center font-inter text-sm font-normal leading-[150%] tracking-[-0.2px]">
                    {testimonial.title}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full flex flex-col items-center gap-10 h-[178px]">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/285e3458b12431bb48c6af9fa43a9bd8a8039e49?width=2880" 
          alt="Footer" 
          className="w-full max-w-[1440px] h-[178px] object-cover"
        />
      </footer>
    </div>
  )
}

export default HomePage;
