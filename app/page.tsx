import CompanionCard from "@/components/companion-card";
import {recentSessions} from "@/constants";
import CompanionsList from "@/components/companions-list";
import CallToAction from "@/components/call-to-action";
//import {getAllCompanions, getRecentSessions} from "@/lib/actions/companion.actions";
//import {getSubjectColor} from "@/lib/utils";

const Page = () => {
  return (
    <main>
      <h1 className="text-2xl underline">Popular companions</h1>
        <section className={"home-section"}>
          <CompanionCard
            id={"123"}
            name={"Armando"}
            topic={"Imaginary Numbers"}
            subject={"science"}
            duration={45}
            color={"#ffda6e"}

          />
            <CompanionCard
                id={"456"}
                name={"Armando"}
                topic={"Imaginary Numbers"}
                subject={"science"}
                duration={45}
                color={"#e5d0ff"}

            />
            <CompanionCard
                id={"789"}
                name={"Armando"}
                topic={"Imaginary Numbers"}
                subject={"science"}
                duration={45}
                color={"#BDE7FF"}

            />
        </section>

        <section className={"home-section"}>
            <CompanionsList
            title={"Recent Sessions"}
            companions={recentSessions}
            className={"w-2/3 max-lg:w-full"}

            />
            <CallToAction/>
        </section>
    </main>
  )
}

export default Page