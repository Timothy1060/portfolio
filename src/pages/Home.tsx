import { Link } from "react-router-dom";

interface IProject {
  type: string;
  title: string;
  link: string;
  description: string;
}

const projects: IProject[] = [
     {
    type: "Website",
    title: "Palmstouch",
    link: "https://www.palmstouch.de/",
    description:
      "A Spa website that provides information about their services, expertise, and contact details. It serves as a professional online presence for the business.",
  },
  {
    type: "Website",
    title: "Hotchson",
    link: "https://hotchson.com",
    description:
      "A consulting firm website that provides information about their services, expertise, and contact details. It serves as a professional online presence for the firm.",
  },
  {
    type: "IOS app",
    title: "Swipe25",
    link: "https://apps.apple.com/app/swipe25/id6759017646",
    description: "A marketplace for services",
  },
  {
    type: "Android app",
    title: "Swipe25",
    link: "https://play.google.com/store/apps/details?id=com.swipe25",
    description: "A marketplace for services",
  },
  {
    type: "Webapp",
    title: "Wordulus",
    link: "https://wordulus.vercel.app/",
    description:
      "A word game that challenges your vocabulary and spelling skills. Play solo or compete with friends to see who can score the highest by guessing words from definitions.",
  },
  {
    type: "Android app",
    title: "Deychop for customers",
    link: "https://play.google.com/store/apps/details?id=com.deychopuser.app",
    description:
      "An app that connects customers with local food vendors, allowing them to order food and have it delivered to their doorstep. It features a user-friendly interface and real-time order tracking.",
  },
  {
    type: "Website",
    title: "Portfolio and Blog",
    link: "https://adetolajide.com.ng/",
    description:
      "A personal portfolio and blog website showcasing projects, skills, and experiences. It serves as a platform to share insights on project management trends.",
  },
  {
    type: "Android app",
    title: "Deychop for Vendors",
    link: "https://play.google.com/store/apps/details?id=com.deychopvendor.app",
    description:
      "An app designed for food vendors to manage their orders, track deliveries, and interact with customers. It provides tools for efficient order management and customer communication.",
  },
  {
    type: "Android app",
    title: "Deychop for Riders",
    link: "https://play.google.com/store/apps/details?id=com.deychoprider.app",
    description:
      "An app for delivery riders to receive and manage food delivery orders. It includes features for route optimization and order tracking, enhancing the delivery process.",
  },
  {
    type: "Website",
    title: "Malcaire consulting",
    link: "https://malcaireconsulting.com/",
    description:
      "A consulting firm website that provides information about their services, expertise, and contact details. It serves as a professional online presence for the firm.",
  }
];

const ProjectItem = ({ item }: { item: IProject }) => {
  return (
    <Link
      key={item?.title}
      to={item?.link}
      target="_blank"
      className="bg-slate-700/40 backdrop-blur-lg rounded-2xl p-6 
                       shadow-lg hover:shadow-2xl hover:-translate-y-1 
                       transition-all border border-slate-600/30 basis-[100%] md:basis-[49%] min-h-[300px]"
    >
      <img
        src={"/app-bg.png"}
        alt={item?.title}
        className="rounded-xl mb-4 h-40 w-full object-contain"
      />

      <span className="text-xs uppercase tracking-wide text-indigo-300">
        {item?.type}
      </span>

      <h2 className="text-xl font-semibold text-white mt-1">{item?.title}</h2>

      <p className="text-slate-300 text-sm mt-2">{item?.description}</p>
    </Link>
  );
};

const Home = () => {
  return (
    <>
      <section className="flex flex-col items-center pt-4 lg:pt-1 pb-16">
        <div className="">
          <img
            className="h-[150px] lg:h-[200px] mb-4 lg-mb-0 w-full"
            src="/device2.png"
            alt="illustration"
          />
        </div>
        <p className="poetsen text-center text-3xl lg:text-8xl">
          SOFTWARE DEVELOPER
        </p>
        <p className="font-light text-center text-sm lg:text-xl mx-2 lg:mx-0 my-3">
          {
            "{ Javascript, React, Nextjs, React Native, Typescript, Tailwind CSS, SASS... }"
          }
        </p>
        <p className="font-medium lg:font-light text-sm lg:text-base text-center w-[80%] lg:w-[35%] mb-3 leading-6">
          Specializing in building and leveraging technologies to bring web and
          app projects to life.
        </p>

        <div className="flex gap-x-4 lg:gap-x-8 items-center mt-6">
          <a
            href="/#project"
            className="text-sm lg:text-base pb-2 font-bold text-custom-blue border-b-2 border-b-custom-blue"
          >
            Projects
          </a>
          <Link
            to="https://drive.google.com/file/d/1rwdDi9z2vMyvj9lU5VnVNn4XcGTuk_uP/view?usp=drivesdk"
            target="_blank"
            className="text-sm lg:text-base pb-2 font-bold text-custom-blue border-b-2 border-b-custom-blue"
          >
            Resume
          </Link>
          <Link
            to="https://www.linkedin.com/in/timothy-iliya-45b2aa163?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            className="text-sm lg:text-base pb-2 font-bold text-custom-blue border-b-2 border-b-custom-blue"
          >
            LinkedIn
          </Link>
        </div>
      </section>

      <section id="project" className="py-20 padding-x">
        <p className="text-center mb-12 text-4xl lg:text-6xl uppercase font-bold">
          Projects ({projects?.length})
        </p>

        <div className="flex gap-5 flex-wrap">
          {projects.map((item) => (
            <ProjectItem key={item?.title} item={item} />
          ))}
        </div>
      </section>

      <section className="py-6 mb-14 padding-x">
        <p className="text-center mb-12 text-4xl lg:text-6xl uppercase font-bold">
          Philosophy
        </p>

        <p className="text-justify">
          I am passionate about creating and bringing ideas to life. My energy
          and self-motivation drive me to deliver exceptional results, meeting
          every challenge head-on with reliability and responsibility. I thrive
          in dynamic environments, easily integrating into teams and tackling
          problems with a collaborative spirit. Whether working with others or
          independently, I handle pressure and deadlines with resilience and
          initiative. Creativity is my guide. With a solid grasp of software
          design and agile methods, I craft solutions that are both functional
          and elegant. My startup experience has sharpened my ability to
          innovate and adapt.
          <br />
          <br />
          I am honest, dependable, and always eager to learn. Time management is
          key for me, ensuring quality and punctuality. My friendly and
          approachable nature helps me build positive relationships with
          colleagues and clients. In the fast-paced world of frontend
          development, independence is essential. I excel in busy settings,
          working autonomously when needed.
          <br />
          <br /> My outgoing and tactful approach allows me to listen
          effectively and solve problems thoughtfully. I live this philosophy in
          every line of code I write and every interface I design. My enthusiasm
          drives innovation, my adaptability fosters teamwork, my creativity
          inspires design, my integrity builds trust, and my independence
          ensures effective problem-solving. This is my path to a fulfilling and
          impactful career in technology.
        </p>
      </section>
    </>
  );
};

export default Home;
