import Container, { SectionWrapper, SectionTitle } from "./ui/Container";
import Card from "./ui/Card";
import { practiceAreas } from "../data";

export default function PracticeAreas() {
  return (
    <SectionWrapper id="practice-areas">
      <Container>
        <SectionTitle
          label="Bidang Hukum"
          title="Bidang Hukum"
          description="Kami menyediakan layanan hukum komprehensif di berbagai bidang untuk memenuhi kebutuhan klien."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {practiceAreas.map((area, i) => {
            const Icon = area.icon;
            return (
              <Card key={i}>
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-primary-50 transition-colors duration-300 group-hover:bg-secondary-50">
                  <Icon
                    size={22}
                    className="text-secondary transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading mt-6 text-xl font-semibold text-primary">
                  {area.title}
                </h3>
                <p className="font-body mt-3 text-sm leading-relaxed text-muted">
                  {area.description}
                </p>
                <div className="mt-6 h-px w-8 bg-secondary/40 transition-all duration-300 group-hover:w-12" aria-hidden="true" />
              </Card>
            );
          })}
        </div>
      </Container>
    </SectionWrapper>
  );
}
