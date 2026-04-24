import { Person } from "src/generated/prisma/client";

export class PersonEntity implements Person {
    name: string;
    id: number;
    orcid: string | null;
    curriculumUrl: string | null;
    affiliation: string | null;
    docOficial: string | null;
    createdAt: Date;
    updatedAt: Date;
   
}
