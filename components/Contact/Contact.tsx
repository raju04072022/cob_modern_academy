

import { Title } from "../Title"
import ContactForm from "./ContactForm";
import ContactMap from "./ContactMap";
export const Contact=()=>{
    return(
        <section className="mx-auto mt-14 mb-16 flex h-max w-full max-w-[1440px] flex-col gap-10 px-5 md:mt-24 md:mb-24 md:gap-12 md:px-10 lg:px-16" id="contact">
            <div className="flex flex-col gap-6">
            <Title>CONTACT</Title>
              <ContactForm/>
            </div>
            <ContactMap/>
        </section>
    )
}