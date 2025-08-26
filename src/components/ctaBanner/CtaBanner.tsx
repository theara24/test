import { FC } from 'react';
import { Button } from '../ui/button';
import Link from 'next/link';

const AdventureSection: FC = () => {
  return (
    <section className="bg-secondary overflow-visible my-0 py-24 mt-24">
      <div className="text-white items-center text-center flex flex-col">
        <h2 className="font-bold text-2xl lg:text-4xl">
          Your research, wherever you are
        </h2>
        <p className="mx-auto mt-6 max-w-7xl text-text-body-text md:text-xl leading-8 text-discription-color">
          Access your documents anytime from your computer, phone, or tablet by
          syncing with trusted cloud services like DocuHub Cloud, Dropbox, and
          OneDrive. Available on Windows, macOS, Linux, Android, and iOS — even
          in a lightweight terminal app for tech-savvy researchers.
        </p>
        <Link href="#" passHref>
          <Button className="bg-accent text-white hover:bg-hover transition-all font-semibold mt-5 cursor-pointer">
            Get Documents
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default AdventureSection;
