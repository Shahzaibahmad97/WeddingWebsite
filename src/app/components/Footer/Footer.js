import Image from "next/image";
import styles from "./Footer.module.scss";
import PropTypes from "prop-types";
import weddingConfig from "../../../../wedding.config.js";

const Footer = ({}) => {
  const { phone, email } = weddingConfig.weddingInfo.contact;
  const { copyrightYear, brandName } = weddingConfig.theme.footer;
  return (
    <>
      <footer className={" mt-32 bg-gray-900 " + styles.footerCon}>
        <div className="container p-6 mx-auto">
          <div className="lg:flex lg:justify-between">
            <div className=" -mx-6 lg:w-1/2">
              <div className="px-6">
                <div className={styles.logo}>
                  <Image src={"/images/eVentful_logo.svg"} alt="" fill />
                </div>
                {/* <a href="#">
                  <img className="w-auto h-7" src="https://merakiui.com/images/full-logo.svg" alt="" />
                </a> */}

                <p className="max-w-md lg:max-w-xl lg:text-2xl mt-2  text-gray-400">
                  Made with ❣️ by EVENTFUL. Contact us to get yours too.
                </p>
              </div>
            </div>
            <div className="mt-6 lg:mt-0 lg:flex-1">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                <div>
                  <h3 className=" lg:text-2xl uppercase text-white">Contact</h3>
                  <span className="block mt-2 text-sm lg:text-2xl  text-gray-400 hover:underline">
                    {phone}
                  </span>
                  <span className="block mt-2 text-sm lg:text-2xl  text-gray-400 hover:underline">
                    {email}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <hr className="h-px my-6 border-none bg-gray-700" />

          <div>
            <p className="text-center lg:text-2xl text-gray-400">© {brandName} {copyrightYear} - All rights reserved</p>
          </div>
        </div>
      </footer>
    </>
  );
};
export default Footer;
Footer.propTypes = {
  children: PropTypes.node,
};
