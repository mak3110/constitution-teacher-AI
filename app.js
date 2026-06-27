/* ==========================================================================
   CONSTITUTION TEACHER - APPLICATION LOGIC
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. DATASETS - CONSTITUTIONS OF INDIA, USA, JAPAN, ENGLAND
// --------------------------------------------------------------------------

const constitutionsData = {
    india: {
        title: "Constitution of India",
        meta: "Adopted: 26 Nov 1949 | Effective: 26 Jan 1950 | Length: 395 Articles",
        desc: "The longest written constitution of any sovereign country, embodying democracy, secularism, socialism, and republicanism with a federal structure.",
        pdf: "pdf/india.pdf",
        toc: [
            { id: "ind-overview", title: "Overview" },
            { id: "ind-preamble", title: "Preamble" },
            { id: "ind-art1", title: "Article 1 (Union)" },
            { id: "ind-art14", title: "Article 14 (Equality)" },
            { id: "ind-art19", title: "Article 19 (Speech & Freedoms)" },
            { id: "ind-art21", title: "Article 21 (Life & Liberty)" },
            { id: "ind-art32", title: "Article 32 (Writs/Remedies)" },
            { id: "ind-art51a", title: "Article 51A (Fundamental Duties)" },
            { id: "ind-art74", title: "Article 74 (Cabinet & President)" },
            { id: "ind-art110", title: "Article 110 (Money Bills)" },
            { id: "ind-art124", title: "Article 124 (Supreme Court)" },
            { id: "ind-art300a", title: "Article 300A (Right to Property)" },
            { id: "ind-art324", title: "Article 324 (Election Commission)" },
            { id: "ind-art352", title: "Article 352 (National Emergency)" },
            { id: "ind-art356", title: "Article 356 (President's Rule)" },
            { id: "ind-art368", title: "Article 368 (Power to Amend)" },
            { id: "ind-art370", title: "Article 370 (Jammu & Kashmir)" },
            { id: "ind-art395", title: "Article 395 (Repeals/End)" }
        ],
        content: {
            "ind-overview": {
                title: "Detailed Structural Directory of the Constitution of India",
                num: "Overview",
                text: `Originally containing 395 Articles divided into 22 Parts and 8 Schedules, the Indian Constitution is the longest written constitution in the world. As of 2024, it has evolved to approximately 448 Articles divided into 25 Parts and 12 Schedules, amended 106 times.

### Part-by-Part Articles Breakdown
- **Part I: The Union and its Territory** (Articles 1–4)
- **Part II: Citizenship** (Articles 5–11)
- **Part III: Fundamental Rights** (Articles 12–35)
  - *Right to Equality* (Articles 14–18)
  - *Right to Freedom* (Articles 19–22)
  - *Right against Exploitation* (Articles 23–24)
  - *Right to Freedom of Religion* (Articles 25–28)
  - *Cultural and Educational Rights* (Articles 29–30)
  - *Right to Constitutional Remedies* (Articles 32–35)
- **Part IV: Directive Principles of State Policy** (Articles 36–51)
- **Part IV-A: Fundamental Duties** (Article 51A)
- **Part V: The Union** (Articles 52–151)
  - *Executive (President, PM)* (Articles 52–78)
  - *Parliament* (Articles 79–122)
  - *Legislative Powers of President* (Article 123)
  - *Union Judiciary (Supreme Court)* (Articles 124–147)
  - *Comptroller & Auditor-General* (Articles 148–151)
- **Part VI: The States** (Articles 152–237)
- **Part VIII: The Union Territories** (Articles 239–242)
- **Part IX, IX-A, IX-B: Local Governments** (Articles 243–243ZT)
  - *Panchayats* (Articles 243–243O)
  - *Municipalities* (Articles 243P–243ZG)
  - *Cooperative Societies* (Articles 243ZH–243ZT)
- **Part XI: Relations Between the Union and the States** (Articles 245–263)
- **Part XII: Finance, Property, Contracts, and Suits** (Articles 264–300A)
  - *Right to Property (Legal right)* (Article 300A)
- **Part XIV & XIV-A: Public Services & Tribunals** (Articles 308–323B)
- **Part XV: Elections** (Articles 324–329A)
- **Part XVII: Official Language** (Articles 343–351)
- **Part XVIII: Emergency Provisions** (Articles 352–360)
  - *National Emergency* (Article 352)
  - *President's Rule (State)* (Article 356)
  - *Financial Emergency* (Article 360)
- **Part XX: Amendment of the Constitution** (Article 368)

### Major Constitutional Amendments List
- **1st Amendment (1951)**: Created the Ninth Schedule to shield agrarian reform laws from judicial review; placed reasonable restrictions on freedom of speech.
- **7th Amendment (1956)**: Restructured states on linguistic lines; abolished the old class divisions of states; established Union Territories.
- **24th Amendment (1971)**: Clarified that Parliament has the supreme power to amend any part of the Constitution, including Part III (Fundamental Rights).
- **42nd Amendment (1976)**: Known as the **'Mini-Constitution'**. Inserted the terms **'Socialist'**, **'Secular'**, and **'Integrity'** into the Preamble; added Part IV-A (Fundamental Duties); limited judicial review powers.
- **44th Amendment (1978)**: Overturned the undemocratic clauses of the 42nd Amendment; restructured emergency declarations; deleted the Right to Property from the Fundamental Rights list (moved to Article 300A).
- **52nd Amendment (1985)**: Introduced the Tenth Schedule, formalizing the Anti-Defection Law to prevent opportunistic party hopping.
- **61st Amendment (1989)**: Lowered the voting age in national and state elections from 21 to 18 years.
- **73rd & 74th Amendments (1992)**: Devolution of local self-government, giving constitutional status to Rural Panchayats and Urban Municipalities.
- **86th Amendment (2002)**: Inserted Article 21A, establishing free and compulsory primary education for children aged 6 to 14 as a Fundamental Right.
- **101st Amendment (2016)**: Introduced the national Goods and Services Tax (GST) framework.
- **103rd Amendment (2019)**: Instituted a 10% reservation limit for Economically Weaker Sections (EWS) in education and jobs.
- **104th Amendment (2020)**: Extended reservations for SCs/STs in legislative bodies; ended nominated seats for Anglo-Indians.
- **105th Amendment (2021)**: Restored state governments' rights to recognize socially and educationally backward classes.
- **106th Amendment (2023)**: Reserved one-third of all seats in the House of the People (Lok Sabha) and State Legislative Assemblies for women.`,
                layman: "The Indian Constitution is the longest and most comprehensive codification of laws in the world. Over its history, it has been amended 106 times to address evolving socio-political needs. Major revisions like the 42nd Amendment (adding 'Secular' & 'Socialist' concepts) and the 86th Amendment (making primary education a mandatory human right) continue to define modern Indian democracy."
            },
            "ind-preamble": {
                title: "Preamble of the Constitution",
                num: "Preamble",
                text: "WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens:\n\nJUSTICE, social, economic and political;\nLIBERTY of thought, expression, belief, faith and worship;\nEQUALITY of status and of opportunity;\nand to promote among them all\nFRATERNITY assuring the dignity of the individual and the unity and integrity of the Nation;\n\nIN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.",
                layman: "The Preamble is the introductory key to the Constitution. It declares that India is: \n- **Sovereign**: Independent from any foreign control. \n- **Socialist**: Aims for economic equality and social justice.\n- **Secular**: The state has no official religion; all faiths are treated equally.\n- **Democratic**: Citizens elect their government.\n- **Republic**: The head of state (President) is elected, not a hereditary king.\n\nIt guarantees Justice, Liberty, Equality, and Fraternity (brotherhood) to ensure individual dignity and national unity."
            },
            "ind-art1": {
                title: "Article 1 - Name and territory of the Union",
                num: "Article 1",
                text: "(1) India, that is Bharat, shall be a Union of States.\n\n(2) The States and the territories thereof shall be as specified in the First Schedule.\n\n(3) The territory of India shall comprise—\n(a) the territories of the States;\n(b) the Union territories specified in the First Schedule; and\n(c) such other territories as may be acquired.",
                layman: "Article 1 officially names the nation and defines its structural nature. Key points:\n- Declares both **'India'** and **'Bharat'** as the official names.\n- Clarifies that it is a **'Union of States'**, meaning states cannot break away or secede from the country. India is an indestructible union of destructible states.\n- Defines Indian territory as comprising States, Union Territories (directly governed by the federal government), and any other lands acquired in the future."
            },
            "ind-art14": {
                title: "Article 14 - Equality before law",
                num: "Article 14",
                text: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
                layman: "Article 14 guarantees two vital concepts of equality to **everyone** (including foreigners and corporations):\n1. **Equality before the Law**: Borrowed from the UK, meaning no one is above the law, regardless of status.\n2. **Equal protection of the Laws**: Borrowed from the US, meaning equals must be treated equally. It allows 'reasonable classification' by the government (like special schemes for women or underprivileged classes) to bring true equality, but prohibits arbitrary discrimination."
            },
            "ind-art19": {
                title: "Article 19 - Protection of certain rights regarding freedom of speech, etc.",
                num: "Article 19",
                text: "(1) All citizens shall have the right—\n(a) to freedom of speech and expression;\n(b) to assemble peaceably and without arms;\n(c) to form associations or unions or co-operative societies;\n(d) to move freely throughout the territory of India;\n(e) to reside and settle in any part of the territory of India; and\n(g) to practise any profession, or to carry on any occupation, trade or business.",
                layman: "Article 19 is the backbone of Indian civil liberties, guaranteeing six basic freedoms to **citizens only**:\n- **Speech & Expression**: Expressing views, press freedom, blogging.\n- **Peaceful Assembly**: Gathering for protest or meetings without weapons.\n- **Association**: Creating political parties, labor unions, or clubs.\n- **Movement**: Traveling anywhere in India.\n- **Residence**: Living and settling anywhere in India.\n- **Trade/Profession**: Practicing any business or job of choice.\n\n*Note*: These are not absolute. The government can place 'reasonable restrictions' for national security, public order, or decency."
            },
            "ind-art21": {
                title: "Article 21 - Protection of life and personal liberty",
                num: "Article 21",
                text: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
                layman: "Article 21 is the most widely interpreted and fundamental article. \n- It guarantees that the state cannot take away your **life** or **freedom** unless it follows a fair, just, and reasonable legal procedure.\n- Over the years, the Supreme Court has expanded this to include the right to: clean drinking water, clean air, privacy, shelter, education (Article 21A), healthcare, a speedy trial, and even the right to sleep peacefully."
            },
            "ind-art32": {
                title: "Article 32 - Remedies for enforcement of rights",
                num: "Article 32",
                text: "(1) The right to move the Supreme Court by appropriate proceedings for the enforcement of the rights conferred by this Part is guaranteed.\n\n(2) The Supreme Court shall have power to issue directions or orders or writs, including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto and certiorari, whichever may be appropriate, for the enforcement of any of the rights...",
                layman: "Dr. B.R. Ambedkar called Article 32 the **'Soul of the Constitution'**. \n- Having rights is useless if you cannot enforce them. This article gives you the right to bypass lower courts and go **directly to the Supreme Court** if your Fundamental Rights are violated.\n- The Court can issue 'Writs' (special orders) to force government bodies to comply. For example: **Habeas Corpus** (release someone illegally arrested) or **Mandamus** (force an official to do their duty)."
            },
            "ind-art51a": {
                title: "Article 51A - Fundamental Duties",
                num: "Article 51A",
                text: "It shall be the duty of every citizen of India—\n(a) to abide by the Constitution and respect its ideals and institutions, the National Flag and the National Anthem;\n(b) to cherish and follow the noble ideals which inspired our national struggle for freedom;\n(c) to uphold and protect the sovereignty, unity and integrity of India;\n(d) to defend the country and render national service when called upon to do so...\n(k) who is a parent or guardian to provide opportunities for education to his child...",
                layman: "Added in 1976 (and expanded in 2002), Article 51A outlines **11 civic duties** for Indian citizens. Unlike Rights, these are not directly enforceable by courts, but serve as moral guides. They ask citizens to respect national symbols, protect the environment, safeguard public property, avoid violence, strive for excellence, and ensure children under 14 get schooling."
            },
            "ind-art74": {
                title: "Article 74 - Council of Ministers to aid and advise President",
                num: "Article 74",
                text: "(1) There shall be a Council of Ministers with the Prime Minister at the head to aid and advise the President who shall, in the exercise of his functions, act in accordance with such advice:\n\nProvided that the President may require the Council of Ministers to reconsider such advice, either generally or otherwise, and the President shall act in accordance with the advice tendered after such reconsideration.",
                layman: "Article 74 establishes the parliamentary system where the President (head of state) is bound to act on the advice of the Prime Minister and the Cabinet (real executive power). The President can send advice back once for reconsideration, but must follow it if the Cabinet returns it unchanged."
            },
            "ind-art110": {
                title: "Article 110 - Definition of Money Bills",
                num: "Article 110",
                text: "(1) For the purposes of this Chapter, a Bill shall be deemed to be a Money Bill if it contains only provisions dealing with all or any of the following matters, namely:—\n(a) the imposition, abolition, remission, alteration or regulation of any tax;\n(b) the regulation of the borrowing of money or the giving of any guarantee by the Government of India...\n\n(3) If any question arises whether a Bill is a Money Bill or not, the decision of the Speaker of the House of the People thereon shall be final.",
                layman: "Defines a Money Bill, which deals strictly with government taxes, spending, or borrowing. The Speaker of the Lok Sabha has the final authority to declare a bill as a Money Bill, which bypasses the voting power of the Rajya Sabha."
            },
            "ind-art124": {
                title: "Article 124 - Establishment and constitution of Supreme Court",
                num: "Article 124",
                text: "(1) There shall be a Supreme Court of India consisting of a Chief Justice of India and, until Parliament by law prescribes a larger number, of not more than seven other Judges.",
                layman: "Establishes the Supreme Court of India as the apex court, outlining the appointment, qualifications, and removal process of Supreme Court judges."
            },
            "ind-art300a": {
                title: "Article 300A - Persons not to be deprived of property save by authority of law",
                num: "Article 300A",
                text: "No person shall be deprived of his property save by authority of law.",
                layman: "Originally, the Right to Property was a Fundamental Right (Article 19(1)(f)). The 44th Amendment in 1978 removed it and added Article 300A, making property ownership a constitutional/legal right instead. The state can still acquire private land for public projects, but only by passing a legal act and offering fair compensation."
            },
            "ind-art324": {
                title: "Article 324 - Superintendence, direction and control of elections to be vested in an Election Commission",
                num: "Article 324",
                text: "(1) The superintendence, direction and control of the preparation of the electoral rolls for, and the conduct of, all elections to Parliament and to the Legislature of every State and of elections to the offices of President and Vice-President held under this Constitution shall be vested in a Commission...",
                layman: "Vests the power of conducting free and fair national and state elections in an independent body: the Election Commission of India, ensuring the election process is shielded from ruling government interference."
            },
            "ind-art352": {
                title: "Article 352 - Proclamation of Emergency",
                num: "Article 352",
                text: "(1) If the President is satisfied that a grave emergency exists whereby the security of India or of any part of the territory thereof is threatened, whether by war or external aggression or armed rebellion, he may, by Proclamation, make a declaration to that effect...",
                layman: "Allows the President to declare a National Emergency if the nation's security is threatened by war, external invasion, or 'armed rebellion' (changed from 'internal disturbance' by the 44th Amendment). During an emergency, the federal government gains sweeping powers over states and certain Fundamental Rights (except Articles 20 and 21) can be suspended."
            },
            "ind-art356": {
                title: "Article 356 - Provisions in case of failure of constitutional machinery in States",
                num: "Article 356",
                text: "(1) If the President, on receipt of a report from the Governor of a State or otherwise, is satisfied that a situation has arisen in which the government of the State cannot be carried on in accordance with the provisions of this Constitution, the President may by Proclamation—\n(a) assume to himself all or any of the functions of the government of the State...",
                layman: "Commonly known as President's Rule. If a state government collapses or fails to run according to the constitution, the federal government can dismiss the state legislature and assume direct rule over the state through the Governor."
            },
            "ind-art368": {
                title: "Article 368 - Power of Parliament to amend the Constitution and procedure therefor",
                num: "Article 368",
                text: "(1) Notwithstanding anything in this Constitution, Parliament may in exercise of its constituent power amend by way of addition, variation or repeal any provision of this Constitution in accordance with the procedure laid down in this article...",
                layman: "Outlines how the Constitution can be amended. It requires special majorities in Parliament and, for federal issues, ratification by half of the states. Note: The Supreme Court ruled in the Kesavananda Bharati case (1973) that Parliament cannot use Article 368 to destroy the 'Basic Structure' of the Constitution (such as democracy, secularism, or judicial independence)."
            },
            "ind-art370": {
                title: "Article 370 - Temporary provisions with respect to the State of Jammu and Kashmir",
                num: "Article 370",
                text: "Notwithstanding anything in this Constitution,—\n(a) the provisions of article 238 shall not apply in relation to the State of Jammu and Kashmir;\n(b) the power of Parliament to make laws for the said State shall be limited to...",
                layman: "Granted special autonomous status to Jammu and Kashmir, allowing it to have its own constitution, flag, and internal administrative authority. In August 2019, the President of India issued constitutional orders making all clauses of Article 370 inoperative, effectively integrating Jammu and Kashmir fully into the Indian Union."
            },
            "ind-art395": {
                title: "Article 395 - Repeals",
                num: "Article 395",
                text: "The Indian Independence Act, 1947, and the Government of India Act, 1935, together with all enactments amending or supplementing the latter Act, but not including the Abolition of Privy Council Jurisdiction Act, 1949, are hereby repealed.",
                layman: "The final article of the original Constitution. It officially repealed the colonial British rule acts (Indian Independence Act 1947 and Government of India Act 1935), declaring the Constitution of India as the sole supreme legal document governing the country."
            }
        }
    },
    usa: {
        title: "Constitution of the United States",
        meta: "Adopted: 17 Sep 1787 | Effective: 4 Mar 1789 | Length: 7 Articles & 27 Amendments",
        desc: "The supreme law of the United States, famous for separation of powers (three branches of government) and checks and balances.",
        pdf: "pdf/usa.pdf",
        toc: [
            { id: "usa-overview", title: "Overview" },
            { id: "usa-preamble", title: "Preamble" },
            { id: "usa-art1", title: "Article I (Congress)" },
            { id: "usa-art2", title: "Article II (President)" },
            { id: "usa-art3", title: "Article III (Judiciary)" },
            { id: "usa-amend1", title: "Amendment I (Freedoms)" },
            { id: "usa-amend2", title: "Amendment II (Arms)" },
            { id: "usa-amend14", title: "Amendment XIV (Rights)" }
        ],
        content: {
            "usa-overview": {
                title: "Detailed Structural Directory of the US Constitution",
                num: "Overview",
                text: `Drafted in 1787 and ratified in 1788, the United States Constitution is the supreme law of the land and the shortest written constitution in active service. It contains 7 Articles followed by 27 subsequent Amendments.

### The 7 Constitutional Articles Breakdown
- **Article I: The Legislative Branch** (Sections 1–10)
  - Vests lawmaking power in Congress (House of Representatives and Senate).
  - Outlines fiscal powers (taxes, borrowing), trade regulation, and military declarations.
- **Article II: The Executive Branch** (Sections 1–4)
  - Vests power in the President and Vice President.
  - Establishes Electoral College systems, presidential powers (Commander in Chief, Treaties, Appointments), and impeachment criteria.
- **Article III: The Judicial Branch** (Sections 1–3)
  - Vests federal judicial power in one Supreme Court and federal courts.
  - Dictates lifetime tenure for judges and defines treason.
- **Article IV: State Relations** (Sections 1–4)
  - Requires states to extend 'Full Faith and Credit' to other states' public acts.
  - Outlines citizen immunities, extraditions, and congressional admission of new states.
- **Article V: The Amendment Process**
  - Requires a two-thirds vote in both houses of Congress or constitutional convention to propose changes.
  - Requires ratification by three-fourths of state legislatures or state conventions.
- **Article VI: Federal Supremacy & Legal Oaths**
  - Vests the Constitution, federal statutes, and treaties as the **Supreme Law of the Land**.
  - Asserts federal assumption of pre-constitutional debts and bans religious tests for public office.
- **Article VII: Ratification**
  - Established that approval from 9 of the original 13 states was required to establish the Constitution.

### All 27 US Amendments List
- **Amendments 1–10: The Bill of Rights (1791)**:
  - **1st**: Freedoms of speech, press, religion, assembly, and petition.
  - **2nd**: Right to keep and bear arms.
  - **3rd**: Restrictions on quartering soldiers.
  - **4th**: Protection against unreasonable search and seizure.
  - **5th**: Grand jury trials, double jeopardy, self-incrimination, and eminent domain.
  - **6th**: Right to a speedy, public trial by jury in criminal cases.
  - **7th**: Right to jury trial in civil cases.
  - **8th**: Protection against excessive bail and cruel or unusual punishments.
  - **9th**: Unenumerated rights belong to the people.
  - **10th**: Reserved powers go to states or the people.
- **11th Amendment (1795)**: State sovereign immunity from out-of-state lawsuits.
- **12th Amendment (1804)**: Refined Electoral College rules for electing President/Vice President.
- **13th Amendment (1865)**: Abolished slavery and involuntary servitude.
- **14th Amendment (1868)**: Guaranteed equal protection under the law, due process for states, and citizenship rights.
- **15th Amendment (1870)**: Prohibited denial of voting rights based on race or color.
- **16th Amendment (1913)**: Allowed Congress to levy individual income taxes.
- **17th Amendment (1913)**: Established direct election of US senators by popular vote.
- **18th Amendment (1919)**: Instituted Prohibition (banned manufacture and sale of alcohol).
- **19th Amendment (1920)**: Granted women the right to vote.
- **20th Amendment (1933)**: Set term start dates for President (Jan 20) and Congress (Jan 3).
- **21st Amendment (1933)**: Repealed the 18th Amendment (ended Prohibition).
- **22nd Amendment (1951)**: Limited individual presidential terms to a maximum of two terms.
- **23rd Amendment (1961)**: Allowed Washington D.C. to cast votes in the Electoral College.
- **24th Amendment (1964)**: Outlawed poll taxes in federal elections.
- **25th Amendment (1967)**: Codified rules for presidential succession, disability, and vacancies.
- **26th Amendment (1971)**: Lowered the voting age to 18.
- **27th Amendment (1992)**: Restricts congressional pay raises from taking effect until after an election.`,
                layman: "The US Constitution provides the core architecture for American federalism. The first 10 amendments (Bill of Rights) secure personal freedoms, while historic updates like the Reconstruction Amendments (13th, 14th, 15th) and the 19th (women's suffrage) expanded equal rights to previously marginalized populations."
            },
            "usa-preamble": {
                title: "Preamble of the US Constitution",
                num: "Preamble",
                text: "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.",
                layman: "The Preamble outlines the core reasons for writing the constitution. It states that the power of governance comes from **'We the People'** (popular sovereignty). The six primary goals are:\n1. Create a stronger, unified country ('more perfect Union').\n2. Establish fair laws ('Justice').\n3. Maintain peace at home ('Tranquility').\n4. Defend the nation collectively ('common defence').\n5. Help citizens thrive ('general Welfare').\n6. Guarantee freedom for current and future generations ('Liberty')."
            },
            "usa-art1": {
                title: "Article I - The Legislative Branch",
                num: "Article I",
                text: "Section 1: All legislative Powers herein granted shall be vested in a Congress of the United States, which shall consist of a Senate and House of Representatives.\n\nSection 8: The Congress shall have Power To lay and collect Taxes... To borrow Money... To regulate Commerce with foreign Nations... To coin Money... To declare War... And To make all Laws which shall be necessary and proper...",
                layman: "Article I establishes the **Congress** to write laws. It divides Congress into two chambers (Bicameral legislature):\n- **House of Representatives**: Representative count is based on state population (representing the general public).\n- **Senate**: Every state gets exactly 2 senators (representing state equality).\n- **Section 8** details the powers: taxing, borrowing money, declaring war, coining currency, and the 'Elastic Clause' (making laws necessary to execute their duties)."
            },
            "usa-art2": {
                title: "Article II - The Executive Branch",
                num: "Article II",
                text: "Section 1: The executive Power shall be vested in a President of the United States of America. He shall hold his Office during the Term of four Years...\n\nSection 2: The President shall be Commander in Chief of the Army and Navy... He shall have Power, by and with the Advice and Consent of the Senate, to make Treaties... and appoint Ambassadors, Judges of the supreme Court...",
                layman: "Article II creates the **Executive Branch** to enforce and run laws:\n- Powers are held by the **President**, serving a 4-year term.\n- Declares the President as **Commander in Chief** of the military.\n- Dictates that the President can make treaties and appoint Supreme Court judges, but must get approval (**'Advice and Consent'**) from the Senate, showcasing the US system of checks and balances."
            },
            "usa-art3": {
                title: "Article III - The Judicial Branch",
                num: "Article III",
                text: "Section 1: The judicial Power of the United States, shall be vested in one supreme Court, and in such inferior Courts as the Congress may from time to time ordain and establish. The Judges, both of the supreme and inferior Courts, shall hold their Offices during good Behaviour...\n\nSection 2: The judicial Power shall extend to all Cases, in Law and Equity, arising under this Constitution...",
                layman: "Article III establishes the **Federal Court System**:\n- Vests supreme judicial authority in **one Supreme Court**.\n- Declares that federal judges serve for life ('during good Behaviour') to protect them from political pressure.\n- Gives them jurisdiction over federal questions, interstate disputes, and constitutional review (which led to the power of **Judicial Review** to strike down unconstitutional laws)."
            },
            "usa-amend1": {
                title: "Amendment I - Freedom of Expression, Religion, Assembly",
                num: "Amendment 1",
                text: "Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances.",
                layman: "The First Amendment (part of the **Bill of Rights**) forbids Congress from interfering with five fundamental freedoms:\n- **Religion**: Separation of church and state, and freedom to practice any religion (or none).\n- **Speech**: Right to express opinions and ideas without government censorship.\n- **Press**: Right of journalists to report news.\n- **Assembly**: Right to gather peacefully in groups.\n- **Petition**: Right to protest and ask the government to fix problems."
            },
            "usa-amend2": {
                title: "Amendment II - Right to Bear Arms",
                num: "Amendment 2",
                text: "A well regulated Militia, being necessary to the security of a free State, the right of the people to keep and bear Arms, shall not be infringed.",
                layman: "One of the most debated amendments. \n- It protects the right of individuals to own and carry weapons (**'bear Arms'**) for self-defense.\n- The opening phrase mentions a **'well regulated Militia'** (historical context of local citizens defense forces during the Revolutionary War), leading to ongoing debates about whether the right applies to individuals generally or strictly within organized state militias."
            },
            "usa-amend14": {
                title: "Amendment XIV - Citizenship Rights, Due Process & Equal Protection",
                num: "Amendment 14",
                text: "Section 1: All persons born or naturalized in the United States... are citizens of the United States and of the State wherein they reside. No State shall make or enforce any law which shall abridge the privileges or immunities of citizens... nor shall any State deprive any person of life, liberty, or property, without due process of law; nor deny to any person... the equal protection of the laws.",
                layman: "Ratified after the Civil War, this is the most critical amendment for civil rights. It states:\n- **Citizenship**: Anyone born in the US is a citizen.\n- **Due Process**: States (not just the federal government) must treat everyone fairly before taking away life, liberty, or property.\n- **Equal Protection**: States must give everyone equal legal protection, prohibiting discriminatory segregation and laws."
            }
        }
    },
    japan: {
        title: "Constitution of Japan",
        meta: "Adopted: 3 Nov 1946 | Effective: 3 May 1947 | Length: 103 Articles",
        desc: "Also known as the 'Post-war Constitution' or 'Pacifist Constitution', famous for Article 9 which renounces war.",
        pdf: "pdf/japan.pdf",
        toc: [
            { id: "jap-overview", title: "Overview" },
            { id: "jap-preamble", title: "Preamble" },
            { id: "jap-art1", title: "Article 1 (The Emperor)" },
            { id: "jap-art9", title: "Article 9 (Renunciation of War)" },
            { id: "jap-art14", title: "Article 14 (Equality)" },
            { id: "jap-art21", title: "Article 21 (Expression)" },
            { id: "jap-art41", title: "Article 41 (Diet/Parliament)" }
        ],
        content: {
            "jap-overview": {
                title: "Detailed Structural Directory of the Japanese Constitution",
                num: "Overview",
                text: `Adopted in 1946 and effective in 1947, the Constitution of Japan serves as the supreme law of the nation, establishing a constitutional monarchy and a parliamentary cabinet system. Famous for its anti-war principles, it contains 11 Chapters and 103 Articles.

### The 11 Chapters & 103 Articles Breakdown
- **Chapter I: The Emperor** (Articles 1–8)
  - Vests sovereignty in the people; defines the Emperor as a ceremonial symbol of state unity.
  - Imperial properties belong to the state.
- **Chapter II: Renunciation of War** (Article 9)
  - Renounces war as a sovereign right of the nation and the threat or use of force to settle international disputes.
  - Prohibits maintaining land, sea, and air forces or other war potential.
- **Chapter III: Rights and Duties of the People** (Articles 10–40)
  - Establishes equal rights under the law and bans nobility structures.
  - Guarantees freedoms of assembly, association, speech, and academic pursuit.
  - Assures judicial protections, right to work, and basic welfare rights.
- **Chapter IV: The Diet** (Articles 41–64)
  - Designates the Diet (consisting of the House of Representatives and the House of Councillors) as the highest organ of state power.
- **Chapter V: The Cabinet** (Articles 65–75)
  - Vests executive power in a Prime Minister and cabinet, answerable to the Diet.
- **Chapter VI: Judiciary** (Articles 76–82)
  - Guarantees judicial independence; establishes the Supreme Court as the final arbiter of constitutionality.
- **Chapter VII: Finance** (Articles 83–91)
  - Asserts that all public funds and expenditures must be approved by the Diet.
- **Chapter VIII: Local Self-Government** (Articles 92–95)
  - Formulates local self-rule and autonomous legislative powers for municipalities.
- **Chapter IX: Amendments** (Article 96)
  - Requires a two-thirds vote in both houses of the Diet followed by a majority vote in a public referendum to make changes.
- **Chapter X: Supreme Law** (Articles 97–99)
  - Vests the constitution as supreme over all laws, treaties, and public acts.
- **Chapter XI: Supplementary Provisions** (Articles 100–103)
  - Dictates details about transition, implementation, and original civil service oaths.

### Amendments History
- **Zero Amendments**: The Japanese Constitution has **never** been amended since it went into effect on May 3, 1947. The high threshold set by Article 96 and ongoing public debates regarding Article 9 have prevented any modifications.`,
                layman: "The post-war Japanese Constitution is unique globally because it has never been modified. It remains exactly as written in 1946. Its core structures are a symbolic Emperor, a parliamentary cabinet, and Article 9 (renunciation of militarism), guaranteeing absolute popular sovereignty and peace."
            },
            "jap-preamble": {
                title: "Preamble of the Japanese Constitution",
                num: "Preamble",
                text: "We, the Japanese people, acting through our duly elected representatives in the National Diet, resolved that we shall secure for ourselves and our posterity the fruits of peaceful cooperation with all nations and the blessings of liberty throughout this land, and resolved that never again shall we be visited with the horrors of war through the action of government, do proclaim that sovereign power resides with the people and do firmly establish this Constitution.",
                layman: "The Preamble shifts the core philosophy of Japan:\n- Declares that **sovereign power** belongs to the citizens (popular sovereignty), whereas under the old Meiji constitution, sovereignty belonged to the Emperor.\n- Resolves that the nation will pursue **peace** and never experience the horrors of war again.\n- Asserts Japan's commitment to international cooperation, human rights, and democratic principles."
            },
            "jap-art1": {
                title: "Article 1 - The Emperor as Symbol",
                num: "Article 1",
                text: "The Emperor shall be the symbol of the State and of the unity of the People, deriving his position from the will of the people with whom resides sovereign power.",
                layman: "Article 1 completely strips the Emperor of political, executive, or military powers, turning him into a **ceremonial figurehead**.\n- Declares the Emperor strictly as a **'symbol'** of the nation and public unity.\n- Re-emphasizes that his position exists solely because of the democratic **will of the Japanese people**."
            },
            "jap-art9": {
                title: "Article 9 - Renunciation of War",
                num: "Article 9",
                text: "(1) Aspiring sincerely to an international peace based on justice and order, the Japanese people forever renounce war as a sovereign right of the nation and the threat or use of force as means of settling international disputes.\n\n(2) In order to accomplish the aim of the preceding paragraph, land, sea, and air forces, as well as other war potential, will never be maintained. The right of belligerency of the state will not be recognized.",
                layman: "This is the world-famous **'Pacifist Clause'**:\n- Japan **renounces war** and force as a way to solve international disputes.\n- Declares that Japan will **never maintain military forces** (army, navy, air force) or other war assets, and refuses the state's right to wage war.\n- *Note*: Over time, this has been interpreted to allow the **Japan Self-Defense Forces (JSDF)** strictly for protecting the homeland if directly attacked, but forbids offensive military operations."
            },
            "jap-art14": {
                title: "Article 14 - Equality under the law",
                num: "Article 14",
                text: "(1) All of the people are equal under the law and there shall be no discrimination in political, economic or social relations because of race, creed, sex, social status or family origin.\n\n(2) Peers and peerage shall not be recognized.\n\n(3) No privilege shall accompany any award of honor, decoration or any distinction...",
                layman: "Article 14 guarantees absolute social equality:\n- Outlaws discrimination based on race, beliefs, gender, social status, or family background.\n- **Abolishes the peerage system** (nobility, aristocrats, dukes, barons), except for the immediate Imperial family. This broke the old feudal structures in post-WWII Japan."
            },
            "jap-art21": {
                title: "Article 21 - Freedom of assembly, association, speech",
                num: "Article 21",
                text: "(1) Freedom of assembly and association as well as speech, press and all other forms of expression are guaranteed.\n\n(2) No censorship shall be maintained, nor shall the secrecy of any means of communication be violated.",
                layman: "Article 21 guarantees civil liberties:\n- Full freedom of speech, assembly, press, and writing.\n- Explicitly **bans government censorship**.\n- Protects communication secrecy (meaning the government cannot wiretap or read private letters/emails without strict judicial warrants)."
            },
            "jap-art41": {
                title: "Article 41 - The National Diet",
                num: "Article 41",
                text: "The Diet shall be the highest organ of state power, and shall be the sole law-making organ of the State.",
                layman: "Article 41 establishes the **National Diet** (parliament) as the core governing authority:\n- Vests legislative authority solely in the Diet, which consists of the House of Representatives and the House of Councillors.\n- Replaces the executive-heavy model of pre-war Japan with a parliamentary cabinet system where the Prime Minister is selected directly by the Diet."
            }
        }
    },
    england: {
        title: "The English (UK) Constitution",
        meta: "Uncodified | Evolved over 800+ years | Comprises Statutes, Common Law & Conventions",
        desc: "A highly flexible constitution built on historic statutes like Magna Carta, Parliamentary sovereignty, and judicial precedents.",
        pdf: "pdf/england.pdf",
        toc: [
            { id: "eng-overview", title: "Overview" },
            { id: "eng-magna", title: "Magna Carta (1215)" },
            { id: "eng-bill", title: "Bill of Rights (1689)" },
            { id: "eng-sovereign", title: "Parliamentary Sovereignty" },
            { id: "eng-hra", title: "Human Rights Act (1998)" },
            { id: "eng-cra", title: "Constitutional Reform (2005)" }
        ],
        content: {
            "eng-overview": {
                title: "Detailed Structural Directory of the UK (English) Constitution",
                num: "Overview",
                text: `Unlike most nations, the United Kingdom does not have a single codified constitution. Instead, its constitution is 'uncodified' and exists across multiple historic documents, acts of parliament (statutes), common law precedents, royal prerogatives, and unwritten conventions.

### Twin Pillars of the UK Constitution
1. **Parliamentary Sovereignty**: The Westminster Parliament is the supreme legal authority. It can make or unmake any law by simple majority. No court can strike down an Act of Parliament.
2. **The Rule of Law**: The government and its agents must act within lawful authority, and everyone is equal before the law.

### Key Historical Documents & Constitutional Statutes
- **Magna Carta (1215)**: Established that the monarch is subject to the law; created early trials by peers and due process.
- **Bill of Rights (1689)**: Finalized parliamentary supremacy over the Crown, banned suspension of laws by royal decree, protected parliamentary free speech, and outlawed excessive bail or cruel punishments.
- **Act of Settlement (1701)**: Governed royal succession and protected the independence of judges from royal interference.
- **Acts of Union (1707 & 1800)**: Formed the Kingdom of Great Britain (with Scotland) and the United Kingdom (with Ireland).
- **Parliament Acts (1911 & 1949)**: Restricted the unelected House of Lords' powers, allowing the elected House of Commons to bypass their veto.
- **European Communities Act (1972) / EU Withdrawal Act (2018)**: Governed the UK's participation in and eventual exit (Brexit) from European institutions.
- **Human Rights Act (1998)**: Incorporated ECHR rights directly into UK law, allowing citizens to sue for rights violations in local courts.
- **House of Lords Act (1999)**: Removed the majority of hereditary peers from the legislative chamber.
- **Devolution Acts (1998)**: Established devolved parliaments and governments in Scotland, Wales, and Northern Ireland.
- **Constitutional Reform Act (2005)**: Set up the independent UK Supreme Court, separating the judiciary from the House of Lords.
- **Fixed-term Parliaments Act (2011) / Dissolution Act (2022)**: Set and subsequently restored prime ministerial discretion over election schedules.`,
                layman: "The UK has an unwritten (uncodified) constitution built on century-old laws, court cases, and unwritten rules (conventions) like the monarch always rubber-stamping laws passed by parliament. This structure is highly flexible: Parliament can amend these constitutional rules by passing a regular law."
            },
            "eng-magna": {
                title: "Magna Carta (1215) - The Great Charter",
                num: "Magna Carta",
                text: "Clause 39: No free man shall be seized or imprisoned, or stripped of his rights or possessions, or outlawed or exiled, or deprived of his standing in any other way, nor will we proceed with force against him, or send others to do so, except by the lawful judgment of his equals or by the law of the land.",
                layman: "Magna Carta (Latin for 'Great Charter') signed by King John in 1215 is the ancestor of modern rights:\n- It established that **no one is above the law**, including the King.\n- Clause 39 is the origin of **Due Process** and **Fair Trial**: The King cannot lock you up or take your stuff unless you are tried and convicted under the law by a jury of your peers."
            },
            "eng-bill": {
                title: "Bill of Rights (1689)",
                num: "Bill of Rights",
                text: "That the pretended power of suspending of laws or the execution of laws by regall authority without consent of Parlyament is illegall... That freedom of speech and debates or proceedings in Parlyament ought not to be impeached or questioned in any court or place out of Parlyament...",
                layman: "The Bill of Rights 1689 established the balance of power between the Crown and Parliament:\n- Stated the Monarch cannot suspend laws without Parliament's consent.\n- Set up **Parliamentary Privilege**: Members of Parliament have absolute freedom of speech inside Parliament. They cannot be sued or arrested for what they say during debates, enabling them to speak truth to power."
            },
            "eng-sovereign": {
                title: "The Principle of Parliamentary Sovereignty",
                num: "Core Doctrine",
                text: "Parliamentary sovereignty is a principle of the UK constitution. It makes Parliament the supreme legal authority in the UK, which can create or end any law. Generally, no Parliament can pass laws that future Parliaments cannot change, and no court can declare an Act of Parliament invalid.",
                layman: "This is the most crucial concept of the UK constitution:\n- **Parliament is supreme**. It has absolute power to make, change, or destroy any law.\n- No court, judge, or government can overrule an Act of Parliament.\n- No Parliament can bind future Parliaments. If Parliament passes a law today, a new Parliament next year can easily throw it away by simple majority vote."
            },
            "eng-hra": {
                title: "Human Rights Act (1998)",
                num: "Human Rights Act",
                text: "Section 3: So far as it is possible to do so, primary legislation and subordinate legislation must be read and given effect in a way which is compatible with the Convention rights.\n\nSection 4: If the court is satisfied that the provision is incompatible with a Convention right, it may make a declaration of that incompatibility.",
                layman: "The Human Rights Act 1998 brought the European Convention on Human Rights (ECHR) directly into UK domestic law:\n- Judges must interpret all UK laws in a way that respects basic human rights (like freedom of speech, assembly, fair trial).\n- If a law conflicts with human rights, judges can issue a **'Declaration of Incompatibility'**. This doesn't delete the law (because Parliament is sovereign), but it forces Parliament to review and change it."
            },
            "eng-cra": {
                title: "Constitutional Reform Act (2005)",
                num: "Constitutional Reform Act",
                text: "Section 3: The Lord Chancellor, other Ministers of the Crown and all with responsibility for matters relating to the judiciary... must uphold the continued independence of the judiciary.\n\nThis Act also established a Supreme Court of the United Kingdom to replace the Appellate Committee of the House of Lords.",
                layman: "This Act modernized the UK government's division of powers:\n- Formally established the **independence of judges** from political government control.\n- Created the **UK Supreme Court** in 2009. Previously, the highest court was inside the House of Lords (meaning the legislature and judiciary were mixed). This act separated them, creating a cleaner separation of powers."
            }
        }
    }
};

// --------------------------------------------------------------------------
// 2. MINDMAP RENDERING DATABASE (MERMAID CODE)
// --------------------------------------------------------------------------

const mindmapsData = {
    india: {
        structure: `mindmap
  root((India Constitution))
    Preamble
      Sovereign
      Socialist
      Secular
      Democratic
      Republic
    Union and States
      28 States
      8 Union Territories
      Indestructible Union
    Key Organs
      Executive
        President
        Prime Minister
        Cabinet
      Legislature
        Lok Sabha
        Rajya Sabha
      Judiciary
        Supreme Court
        High Courts
        District Courts`,
        rights: `mindmap
  root((India Rights))
    Part III Rights
      Right to Equality
        Equality before Law
        No discrimination
      Right to Freedom
        Speech & Expression
        Peaceful Assembly
        Movement
      Right against Exploitation
        No child labor
        No human trafficking
      Religious Freedom
        Conscience
        Manage religious affairs
      Cultural & Education
        Protect minority culture
      Constitutional Remedies
        Article 32
        Supreme Court Writs`,
        powers: `mindmap
  root((India Powers))
    Separation of Powers
      Legislature
        Makes laws
        Lok Sabha - elected
        Rajya Sabha - states
      Executive
        Enforces laws
        Cabinet answerable to Lok Sabha
        Civil Services
      Judiciary
        Interprets laws
        Independent
        Power of Judicial Review`
    },
    usa: {
        structure: `mindmap
  root((US Constitution))
    Preamble
      We the People
      Perfect Union
      Establish Justice
    7 Articles
      Art I Legislative
      Art II Executive
      Art III Judicial
      Art IV State Relations
      Art V Amendment Process
      Art VI Supreme Law
      Art VII Ratification
    27 Amendments
      Bill of Rights 1-10
      Post-Civil War 13-15
      Modern Amendments`,
        rights: `mindmap
  root((US Rights))
    Bill of Rights
      Amendment 1
        Speech & Press
        Religion
        Assembly
      Amendment 2
        Keep & Bear Arms
      Amendment 4
        No search without warrant
      Amendment 5
        Due Process
        Double Jeopardy
      Amendment 6
        Speedy public trial
      Amendment 8
        No cruel punishment
    Civil Rights
      Amendment 14
        Equal Protection
        State Due Process`,
        powers: `mindmap
  root((US Powers))
    Checks & Balances
      Legislative - Congress
        Writes laws
        Can impeach President
        Confirms judges
      Executive - President
        Enforces laws
        Can veto bills
        Appoints judges
      Judicial - Courts
        Interprets laws
        Can declare laws unconstitutional
        Judges serve for life`
    },
    japan: {
        structure: `mindmap
  root((Japan Constitution))
    Preamble
      Sovereignty in People
      Desire for Peace
    Key Chapters
      Emperor as Symbol
      Renunciation of War
      Rights of People
      Diet Lawmaking
      Cabinet Executive
      Judiciary Courts
    Amending Process
      Diet 2/3 approval
      Public referendum majority`,
        rights: `mindmap
  root((Japan Rights))
    Chapter III Rights
      Social Equality
        Article 14
        No peerage class
      Civil Liberties
        Freedom of Speech
        Freedom of Press
        No censorship
      Welfare Right
        Article 25
        Minimum cultured living
      Education
        Compulsory education free
      Labor Rights
        Form labor unions`,
        powers: `mindmap
  root((Japan Powers))
    Parliamentary System
      Legislative - Diet
        Highest state organ
        Selects Prime Minister
      Executive - Cabinet
        Prime Minister
        Cabinet ministers
        Responsible to Diet
      Judiciary - Courts
        Supreme Court
        Review constitutionality`
    },
    england: {
        structure: `mindmap
  root((UK Constitution))
    Uncodified
      Flexible
      Evolving
    Statute Law
      Magna Carta 1215
      Bill of Rights 1689
      Human Rights Act 1998
    Common Law
      Court Precedents
      Judges interpretations
    Conventions
      Traditions
      Unwritten custom`,
        rights: `mindmap
  root((UK Rights))
    Evolutionary Rights
      Magna Carta
        Fair Trial
        Due Process
      Bill of Rights
        Parliament Speech Freedom
      Human Rights Act
        ECHR integration
        Right to Life
        Right to Privacy
        Freedom from torture`,
        powers: `mindmap
  root((UK Powers))
    Constitutional Monarch
      Monarch
        Head of State
        Ceremonial roles
      Legislature - Parliament
        House of Commons
        House of Lords
        Sovereign authority
      Executive - Cabinet
        Prime Minister
        Government offices
      Judiciary - Supreme Court
        Independent court
        Constitutional reform 2005`
    }
};

// --------------------------------------------------------------------------
// 2B. MINDMAP RENDERING STRUCTURED DATA (HTML FALLBACK)
// --------------------------------------------------------------------------

const mindmapsStructuredData = {
    india: {
        structure: {
            root: "India Constitution",
            branches: [
                {
                    title: "Preamble",
                    leaves: ["Sovereign", "Socialist", "Secular", "Democratic", "Republic"]
                },
                {
                    title: "Union and States",
                    leaves: ["28 States", "8 Union Territories", "Indestructible Union"]
                },
                {
                    title: "Key Organs",
                    leaves: ["Executive (President, PM, Cabinet)", "Legislature (Lok Sabha, Rajya Sabha)", "Judiciary (Supreme Court)"]
                }
            ]
        },
        rights: {
            root: "India Rights",
            branches: [
                {
                    title: "Part III Rights",
                    leaves: ["Right to Equality", "Right to Freedom", "Right against Exploitation", "Religious Freedom", "Cultural & Education", "Constitutional Remedies"]
                }
            ]
        },
        powers: {
            root: "India Powers",
            branches: [
                {
                    title: "Separation of Powers",
                    leaves: ["Legislature (Makes laws)", "Executive (Enforces laws)", "Judiciary (Interprets laws)"]
                }
            ]
        }
    },
    usa: {
        structure: {
            root: "US Constitution",
            branches: [
                {
                    title: "Preamble",
                    leaves: ["We the People", "Perfect Union", "Establish Justice"]
                },
                {
                    title: "7 Articles",
                    leaves: ["Art I Legislative", "Art II Executive", "Art III Judicial", "Art IV-VII Administration"]
                },
                {
                    title: "27 Amendments",
                    leaves: ["Bill of Rights 1-10", "Post-Civil War 13-15", "Modern Amendments"]
                }
            ]
        },
        rights: {
            root: "US Rights",
            branches: [
                {
                    title: "Bill of Rights",
                    leaves: ["Amendment 1 (Speech, Religion)", "Amendment 2 (Bear Arms)", "Amendment 4 (No Search)", "Amendment 5-8 (Trial & Punishment)"]
                },
                {
                    title: "Civil Rights",
                    leaves: ["Amendment 14 (Equal Protection)", "State Due Process"]
                }
            ]
        },
        powers: {
            root: "US Powers",
            branches: [
                {
                    title: "Checks & Balances",
                    leaves: ["Legislative (Congress)", "Executive (President)", "Judicial (Courts)"]
                }
            ]
        }
    },
    japan: {
        structure: {
            root: "Japan Constitution",
            branches: [
                {
                    title: "Preamble",
                    leaves: ["Sovereignty in People", "Desire for Peace"]
                },
                {
                    title: "Key Chapters",
                    leaves: ["Emperor as Symbol", "Renunciation of War", "Rights of People", "Diet & Cabinet", "Judiciary"]
                }
            ]
        },
        rights: {
            root: "Japan Rights",
            branches: [
                {
                    title: "Chapter III Rights",
                    leaves: ["Social Equality (Art 14)", "Civil Liberties (Art 21)", "Welfare Right (Art 25)", "Education & Labor"]
                }
            ]
        },
        powers: {
            root: "Japan Powers",
            branches: [
                {
                    title: "Parliamentary System",
                    leaves: ["Legislative (Diet)", "Executive (Cabinet)", "Judiciary (Courts)"]
                }
            ]
        }
    },
    england: {
        structure: {
            root: "UK Constitution",
            branches: [
                {
                    title: "Uncodified",
                    leaves: ["Flexible", "Evolving"]
                },
                {
                    title: "Sources",
                    leaves: ["Statute Law (Acts)", "Common Law (Decisions)", "Conventions (Traditions)"]
                }
            ]
        },
        rights: {
            root: "UK Rights",
            branches: [
                {
                    title: "Evolutionary Rights",
                    leaves: ["Magna Carta (Fair Trial)", "Bill of Rights (MP Speech)", "Human Rights Act (ECHR)"]
                }
            ]
        },
        powers: {
            root: "UK Powers",
            branches: [
                {
                    title: "Constitutional Monarch",
                    leaves: ["Monarch (Head of State)", "Legislature (Parliament)", "Executive (Cabinet)", "Judiciary (Supreme Court)"]
                }
            ]
        }
    }
};

// --------------------------------------------------------------------------
// 3. AI COMPANION SIMULATOR (LOCAL DATABASE)
// --------------------------------------------------------------------------

const aiResponses = {
    india: {
        preamble: "The Preamble to the Constitution of India is a brief introductory statement that sets out the guiding purpose, principles, and philosophy of the document. Under the 42nd Amendment (1976), the words 'Socialist', 'Secular', and 'Integrity' were added. It declares India to be a Sovereign, Socialist, Secular, Democratic Republic, guaranteeing justice, liberty, equality, and promoting fraternity to preserve human dignity and national integration.",
        rights: "Fundamental Rights are contained in Part III (Articles 12-35) of the Indian Constitution. They are legally enforceable by the courts (justiciable). There are six groups of rights: Right to Equality (Articles 14-18), Right to Freedom (Articles 19-22), Right against Exploitation (Articles 23-24), Right to Freedom of Religion (Articles 25-28), Cultural and Educational Rights (Articles 29-30), and the Right to Constitutional Remedies (Article 32). They protect citizens from arbitrary state power.",
        duties: "Fundamental Duties are listed in Article 51A under Part IV-A. They were introduced by the 42nd Amendment in 1976 on the recommendation of the Swaran Singh Committee. There are 11 duties, including respecting the National Flag, protecting sovereignty and integrity, safeguarding public property, defending the country, and protecting the natural environment. They are moral obligations and are non-justiciable (courts cannot punish directly for non-compliance unless backed by separate legislation).",
        court: "The Indian Judiciary is integrated and independent. The Supreme Court is the highest court of appeal, followed by state High Courts and Subordinate Courts. Article 32 gives the Supreme Court the authority to issue writs (Habeas Corpus, Mandamus, etc.) to protect fundamental rights. The courts have the power of 'Judicial Review' to declare parliamentary acts or executive decisions void if they violate the constitution.",
        amendment: "Under Article 368, the Indian Parliament has the power to amend the constitution. Amendments can be made in three ways: 1. By simple majority, 2. By special majority (2/3 of members present and voting and 50% of total strength), and 3. By special majority plus ratification by at least half of the state legislatures. Crucially, the Supreme Court ruled in the Kesavananda Bharati case (1973) that Parliament *cannot* alter the 'Basic Structure' of the constitution (such as democracy, federalism, secularism, and judicial independence).",
        speech: "Article 19(1)(a) guarantees the Right to Freedom of Speech and Expression. This includes the right to express views, print opinions, paint, draw, and run a free press. However, under Article 19(2), the state can impose 'reasonable restrictions' on this freedom in the interest of the sovereignty and integrity of India, security of the State, public order, decency, morality, or contempt of court.",
        ambedkar: "Dr. Bhimrao Ramji (B.R.) Ambedkar is recognized as the 'Father of the Indian Constitution'. He served as the Chairman of the Drafting Committee, which worked for over two years to compile the constitution. He was a champion of social justice, representing the dalit community, and fought to ensure social and economic equality were woven into the legal foundation of the republic.",
        secular: "The word 'Secular' was formally added to the Preamble by the 42nd Amendment in 1976. In India, secularism does not mean a strict wall of separation between church and state (like in the West). Instead, it means the state maintains equal respect and distance from all religions ('Sarva Dharma Sambhava'), has no official religion, and protects the freedom of all citizens to practice, profess, and propagate their faiths."
    },
    usa: {
        preamble: "The Preamble to the US Constitution is an iconic introductory sentence outlining the document's purpose. Written by Gouverneur Morris, it begins with 'We the People', establishing that the source of government power resides in the citizens (popular sovereignty). It lists six goals: forming a more perfect union, establishing justice, ensuring domestic peace, providing common defense, promoting general welfare, and securing liberty.",
        rights: "The first 10 amendments to the US Constitution are known as the Bill of Rights, ratified in 1791 to protect individual liberties from federal government overreach. Key amendments: 1st (Speech, Religion, Press, Assembly), 2nd (Bear Arms), 4th (No unreasonable search/seizure), 5th (Due process, double jeopardy, self-incrimination), 6th (Fair and speedy trial), and 8th (No cruel or unusual punishment). The 14th Amendment later applied these protections against state governments.",
        powers: "The US Constitution splits federal power among three separate branches to prevent tyranny (Separation of Powers): Legislative (Congress writes laws), Executive (President enforces laws), and Judicial (Courts interpret laws). A system of 'Checks and Balances' allows each branch to limit the others. For example: Congress passes laws, but the President can veto them; the President appoints judges, but the Senate must confirm them; and the Supreme Court can strike down laws passed by Congress as unconstitutional.",
        court: "Article III establishes the US Supreme Court as the highest judicial authority. Federal judges serve life terms ('during good Behaviour') to insulate them from political shifts and public opinion. The Supreme Court has the power of 'Judicial Review'—established in Marbury v. Madison (1803)—which allows it to declare acts of Congress or actions of the President unconstitutional and void.",
        amendment: "Article V outlines the amendment process, which is intentionally difficult. An amendment must be proposed either by a 2/3 vote in both the House and Senate, or by a convention called by 2/3 of the states. It must then be ratified (approved) by 3/4 of the state legislatures (or state conventions). Out of thousands of proposals, only 27 amendments have been successful in US history.",
        senate: "Congress is bicameral. The Senate is the upper chamber, consisting of 2 senators from each state (100 total), serving 6-year terms. It represents the states equally, regardless of size. The Senate holds unique powers: approving presidential appointments (Cabinet, ambassadors, judges), ratifying foreign treaties, and holding trials for officials impeached by the House.",
        president: "The Executive power is held by the President of the United States. The President serves as Head of State, Head of Government, and Commander in Chief of the Armed Forces. The President has powers to sign or veto bills, execute federal laws, issue executive orders, pardon offenses, and conduct foreign diplomacy. The President's terms are limited to two terms (22nd Amendment)."
    },
    japan: {
        preamble: "The Preamble of the Japanese Constitution expresses regret over the war, pledges that Japan will never wage war again, and declares that sovereign power belongs to the citizens. It marks a historic shift in Japanese history from imperial sovereignty under the Meiji Constitution to democracy, peace, and international cooperation.",
        emperor: "Under Article 1, the Emperor is defined as the 'symbol of the State and of the unity of the People'. He has no political power and acts only on the advice and approval of the Cabinet (Article 3). His duties are strictly ceremonial, such as appointing the Prime Minister (nominated by the Diet) and receiving foreign ambassadors.",
        war: "Article 9 is the defining feature of Japan's constitution. In Clause 1, Japan renounces war and force to settle disputes. In Clause 2, Japan pledges never to maintain land, sea, or air forces or other war assets. While this suggests no military is allowed, it has been interpreted to allow the Japan Self-Defense Forces (JSDF) solely for national self-defense. Japan maintains a strictly defensive military posture.",
        rights: "Chapter III (Articles 10-40) lists the rights and duties of the people. It is heavily influenced by liberal democratic values, guaranteeing equality (Article 14), freedom of speech (Article 21), and academic freedom. Uniquely, Article 25 guarantees the 'right to maintain the minimum standards of wholesome and cultured living', which is the foundation of Japan's social welfare system.",
        diet: "The National Diet is Japan's parliament, established under Article 41 as the 'highest organ of state power'. It is bicameral, consisting of the House of Representatives and the House of Councillors. The Diet is responsible for making laws, approving the national budget, and electing the Prime Minister from among its members.",
        cabinet: "The Executive branch is led by the Cabinet, consisting of the Prime Minister and other ministers. A majority of ministers must be members of the Diet. Under Japan's parliamentary system, the Cabinet is collectively responsible to the Diet. If the House of Representatives passes a vote of no confidence, the Cabinet must resign or dissolve the House for a new election."
    },
    england: {
        overview: "The UK Constitution is uncodified, meaning there is no single master book. Instead, it consists of statute laws (acts of Parliament), common law (judge decisions), conventions (customary practices), and historic documents. Its two main pillars are Parliamentary Sovereignty (Parliament can write or erase any law) and the Rule of Law (all must follow the law equally).",
        magnacarta: "Signed by King John in 1215, Magna Carta is a cornerstone of UK liberty. It established that the King is not above the law. Its most famous clause, Clause 39, declared that no free person could be imprisoned or stripped of their property without the lawful judgment of their peers or by the law of the land, laying the foundation for modern trials and civil rights.",
        sovereignty: "Parliamentary Sovereignty is the supreme legal principle of the UK. Parliament has absolute authority to make or repeal any law. No court can strike down an Act of Parliament, and no Parliament can pass a law that a future Parliament cannot change. This makes the UK constitution highly flexible.",
        billofrights: "The Bill of Rights 1689 was enacted after the Glorious Revolution. It limited the power of the Monarch, banned the King from suspending laws without Parliament's consent, guaranteed free parliamentary elections, and established 'Parliamentary Privilege', which ensures MPs have full freedom of speech during debates.",
        judiciary: "For centuries, the UK judiciary was structurally mixed with the legislature, as the highest court of appeal was a committee of the House of Lords. The Constitutional Reform Act 2005 formally separated them, guaranteeing judicial independence and establishing the independent Supreme Court of the United Kingdom in 2009.",
        conventions: "Constitutional Conventions are unwritten traditional rules that are essential to how the UK runs. They are not legally enforceable by courts, but are followed out of custom. For example: the Monarch always grants Royal Assent to bills passed by Parliament, and the Prime Minister must resign if they lose the confidence of the House of Commons."
    }
};

// --------------------------------------------------------------------------
// 4. MAIN CONTROLLER & APPLICATION LOGIC
// --------------------------------------------------------------------------

class ConstitutionApp {
    constructor() {
        this.currentCountry = 'india';
        this.activeAITab = 'chat';
        this.currentUser = null;
        
        // Initial setup
        this.initElements();
        this.bindEvents();
        this.loadConstitution(this.currentCountry);
        this.checkAuthSession();
    }

    initElements() {
        // Nav & Auth
        this.navLogo = document.getElementById('nav-logo');
        this.btnAbout = document.getElementById('btn-about');
        this.authArea = document.getElementById('auth-area');
        this.btnLogin = document.getElementById('btn-login');
        this.btnSignup = document.getElementById('btn-signup');
        
        // Constitution Selectors & Viewer
        this.tabBtns = document.querySelectorAll('.tab-btn');
        this.btnDownloadPdf = document.getElementById('btn-download-pdf');
        this.countryTitle = document.getElementById('country-title');
        this.countryMeta = document.getElementById('country-meta');
        this.countryDesc = document.getElementById('country-desc');
        this.readerToc = document.getElementById('reader-toc');
        this.readerContent = document.getElementById('reader-content');
        this.scrollProgress = document.getElementById('scroll-progress');
        
        // AI Panel
        this.aiTabBtns = document.querySelectorAll('.ai-tab-btn');
        this.aiPanels = document.querySelectorAll('.ai-panel');
        this.chatMessages = document.getElementById('chat-messages');
        this.chatForm = document.getElementById('chat-form');
        this.chatInput = document.getElementById('chat-input');
        this.quickPromptsContainer = document.getElementById('quick-prompts');
        this.mindmapCanvas = document.getElementById('mindmap-canvas');
        this.mindmapActions = document.querySelectorAll('.mindmap-action');
        
        // Layman Explainer Elements
        this.floatingExplainBtn = document.getElementById('floating-explain-btn');
        this.explainerCard = document.getElementById('explainer-active-card');
        this.explainerOriginal = document.getElementById('explainer-original');
        this.explainerLayman = document.getElementById('explainer-layman');
        this.btnClearExplainer = document.getElementById('btn-clear-explainer');
        this.selectedText = "";
        
        // Modals
        this.modalSignup = document.getElementById('modal-signup');
        this.modalLogin = document.getElementById('modal-login');
        this.modalAbout = document.getElementById('modal-about');
        this.formSignup = document.getElementById('form-signup');
        this.formLogin = document.getElementById('form-login');
        
        // Links inside Modals
        this.linkToLogin = document.getElementById('link-to-login');
        this.linkToSignup = document.getElementById('link-to-signup');
    }

    bindEvents() {
        // Logo action
        this.navLogo.addEventListener('click', () => {
            this.currentCountry = 'india';
            this.updateTabsUI();
            this.loadConstitution('india');
            this.showToast('Reset to Homepage', 'success');
        });

        // About Modal hooks
        this.btnAbout.addEventListener('click', (e) => {
            e.preventDefault();
            this.openModal(this.modalAbout);
        });

        // Auth Modals hooks
        this.btnLogin.addEventListener('click', () => this.openModal(this.modalLogin));
        this.btnSignup.addEventListener('click', () => this.openModal(this.modalSignup));
        
        // Close modals on clicking overlay or close buttons
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeAllModals();
            });
            modal.querySelectorAll('.modal-close, .modal-close-btn').forEach(btn => {
                btn.addEventListener('click', () => this.closeAllModals());
            });
        });

        // Switch links inside modals
        this.linkToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            this.closeAllModals();
            setTimeout(() => this.openModal(this.modalLogin), 150);
        });
        this.linkToSignup.addEventListener('click', (e) => {
            e.preventDefault();
            this.closeAllModals();
            setTimeout(() => this.openModal(this.modalSignup), 150);
        });

        // Form Submissions
        this.formSignup.addEventListener('submit', (e) => this.handleSignup(e));
        this.formLogin.addEventListener('submit', (e) => this.handleLogin(e));

        // Constitution Country Tab selectors
        this.tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const country = btn.getAttribute('data-country');
                if (country !== this.currentCountry) {
                    this.currentCountry = country;
                    this.updateTabsUI();
                    this.loadConstitution(country);
                }
            });
        });

        // Scroll Progress indicator inside reader content
        this.readerContent.addEventListener('scroll', () => {
            const sh = this.readerContent.scrollHeight;
            const ch = this.readerContent.clientHeight;
            const st = this.readerContent.scrollTop;
            const pct = (st / (sh - ch)) * 100;
            this.scrollProgress.style.width = pct + '%';
        });

        // AI Section Tabs
        this.aiTabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.getAttribute('data-tab');
                this.switchAITab(tab);
            });
        });

        // AI Chat form submit
        this.chatForm.addEventListener('submit', (e) => this.handleChatSubmit(e));

        // Mindmap buttons click
        this.mindmapActions.forEach(btn => {
            btn.addEventListener('click', () => {
                const mapType = btn.getAttribute('data-map');
                this.generateMindmap(mapType);
            });
        });

        // Clear explainer board
        this.btnClearExplainer.addEventListener('click', () => {
            this.explainerCard.classList.add('hidden');
        });

        // Selected Text triggers
        this.readerContent.addEventListener('mouseup', (e) => this.handleTextSelection(e));
        document.addEventListener('mousedown', (e) => {
            // Hide explain button if clicked outside
            if (e.target !== this.floatingExplainBtn && !this.floatingExplainBtn.contains(e.target)) {
                this.floatingExplainBtn.classList.add('hidden');
            }
        });
        
        this.floatingExplainBtn.addEventListener('click', () => this.explainSelectedText());
    }

    // --------------------------------------------------------------------------
    // AUTHENTICATION LOGIC (LOCAL STORAGE)
    // --------------------------------------------------------------------------
    
    checkAuthSession() {
        const loggedUser = localStorage.getItem('constitution_user');
        if (loggedUser) {
            this.currentUser = JSON.parse(loggedUser);
            this.updateAuthUI(true);
        } else {
            this.updateAuthUI(false);
        }
    }

    updateAuthUI(isLoggedIn) {
        if (isLoggedIn && this.currentUser) {
            const initials = this.currentUser.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            this.authArea.innerHTML = `
                <div class="user-profile-badge">
                    <div class="user-avatar">${initials}</div>
                    <span class="user-name">${this.currentUser.name}</span>
                    <button class="btn-logout" id="btn-logout" title="Log Out">
                        <i class="fa-solid fa-right-from-bracket"></i>
                    </button>
                </div>
            `;
            // Re-bind log out button
            document.getElementById('btn-logout').addEventListener('click', () => this.handleLogout());
        } else {
            this.authArea.innerHTML = `
                <button class="btn btn-secondary" id="btn-login"><i class="fa-solid fa-right-to-bracket"></i> Log In</button>
                <button class="btn btn-primary" id="btn-signup"><i class="fa-solid fa-user-plus"></i> Sign Up</button>
            `;
            // Re-bind login/signup buttons
            document.getElementById('btn-login').addEventListener('click', () => this.openModal(this.modalLogin));
            document.getElementById('btn-signup').addEventListener('click', () => this.openModal(this.modalSignup));
        }
    }

    handleSignup(e) {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;

        // Simple validation
        if (!name || !email || !password) {
            this.showToast('Please fill all fields', 'danger');
            return;
        }

        // Get users database
        const users = JSON.parse(localStorage.getItem('constitution_users') || '[]');
        if (users.some(u => u.email === email)) {
            this.showToast('Email already registered', 'danger');
            return;
        }

        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('constitution_users', JSON.stringify(users));
        
        // Log user in automatically
        localStorage.setItem('constitution_user', JSON.stringify({ name, email }));
        this.currentUser = { name, email };
        
        this.updateAuthUI(true);
        this.closeAllModals();
        this.formSignup.reset();
        
        this.showToast(`Account created! Welcome, ${name}!`, 'success');
        this.addSystemMessage(`User <strong>${name}</strong> logged in. Legal AI fully customized.`);
    }

    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        const users = JSON.parse(localStorage.getItem('constitution_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            this.showToast('Invalid email or password', 'danger');
            return;
        }

        localStorage.setItem('constitution_user', JSON.stringify({ name: user.name, email: user.email }));
        this.currentUser = { name: user.name, email: user.email };
        
        this.updateAuthUI(true);
        this.closeAllModals();
        this.formLogin.reset();
        
        this.showToast(`Welcome back, ${user.name}!`, 'success');
        this.addSystemMessage(`User <strong>${user.name}</strong> authenticated. Session active.`);
    }

    handleLogout() {
        localStorage.removeItem('constitution_user');
        this.currentUser = null;
        this.updateAuthUI(false);
        this.showToast('Logged out successfully', 'success');
        this.addSystemMessage(`Session ended. Switched to guest reader.`);
    }

    openModal(modal) {
        modal.classList.add('active');
    }

    closeAllModals() {
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.classList.remove('active');
        });
    }

    // --------------------------------------------------------------------------
    // CONSTITUTION LOADING & TEXT VIEWER
    // --------------------------------------------------------------------------

    updateTabsUI() {
        this.tabBtns.forEach(btn => {
            if (btn.getAttribute('data-country') === this.currentCountry) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    loadConstitution(country) {
        const data = constitutionsData[country];
        if (!data) return;

        // Reset scroll position and progress bar
        this.readerContent.scrollTop = 0;
        this.scrollProgress.style.width = '0%';

        // Set Banner Text
        this.countryTitle.textContent = data.title;
        this.countryMeta.textContent = data.meta;
        this.countryDesc.textContent = data.desc;
        
        // Set PDF link
        this.btnDownloadPdf.setAttribute('href', data.pdf);

        // Load TOC
        this.readerToc.innerHTML = '';
        data.toc.forEach((item, index) => {
            const btn = document.createElement('button');
            btn.className = `toc-item ${index === 0 ? 'active' : ''}`;
            btn.textContent = item.title;
            btn.setAttribute('data-id', item.id);
            btn.addEventListener('click', () => {
                this.scrollToArticle(item.id);
            });
            this.readerToc.appendChild(btn);
        });

        // Load content
        this.readerContent.innerHTML = `<div class="constitution-doc"><h1>${data.title}</h1></div>`;
        const container = this.readerContent.querySelector('.constitution-doc');

        data.toc.forEach(item => {
            const artData = data.content[item.id];
            if (!artData) return;

            const card = document.createElement('div');
            card.className = 'article-card';
            card.id = item.id;
            
            card.innerHTML = `
                <span class="article-number">${artData.num}</span>
                <h3>${artData.title}</h3>
                <p style="white-space: pre-line;">${artData.text}</p>
            `;
            container.appendChild(card);
        });

        // Load Country specific AI prompts
        this.loadQuickPrompts(country);

        // Trigger placeholder mindmap for country
        this.generateMindmap('structure');
    }

    scrollToArticle(id) {
        const el = document.getElementById(id);
        if (el) {
            // Scroll container
            const offset = el.offsetTop - this.readerContent.offsetTop - 15;
            this.readerContent.scrollTo({
                top: offset,
                behavior: 'smooth'
            });

            // Update TOC active state
            this.readerToc.querySelectorAll('.toc-item').forEach(btn => {
                if (btn.getAttribute('data-id') === id) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }
    }

    loadQuickPrompts(country) {
        this.quickPromptsContainer.innerHTML = '';
        const prompts = {
            india: [
                { text: "What is Part III?", keyword: "rights" },
                { text: "About Dr. B.R. Ambedkar", keyword: "ambedkar" },
                { text: "Article 19 Speech Rights", keyword: "speech" }
            ],
            usa: [
                { text: "Define Checks & Balances", keyword: "powers" },
                { text: "What is the Bill of Rights?", keyword: "rights" },
                { text: "Explain Article II power", keyword: "president" }
            ],
            japan: [
                { text: "What is Article 9?", keyword: "war" },
                { text: "Ceremonial role of Emperor", keyword: "emperor" },
                { text: "Chapter III rights list", keyword: "rights" }
            ],
            england: [
                { text: "What is Magna Carta?", keyword: "magnacarta" },
                { text: "How is it uncodified?", keyword: "overview" },
                { text: "Define Parliamentary sovereignty", keyword: "sovereignty" }
            ]
        };

        const list = prompts[country] || [];
        list.forEach(p => {
            const tag = document.createElement('span');
            tag.className = 'prompt-tag';
            tag.textContent = p.text;
            tag.addEventListener('click', () => {
                this.chatInput.value = p.text;
                this.handleChatSubmit(null, p.keyword);
            });
            this.quickPromptsContainer.appendChild(tag);
        });
    }

    // --------------------------------------------------------------------------
    // TEXT SELECTION & LAYMAN EXPLAINER POPUP
    // --------------------------------------------------------------------------

    handleTextSelection(e) {
        const selection = window.getSelection();
        const text = selection.toString().trim();
        
        if (text.length > 5) {
            this.selectedText = text;
            
            // Positioning coordinates
            const range = selection.getRangeAt(0);
            const rect = range.getBoundingClientRect();
            
            // Show floating action button
            this.floatingExplainBtn.style.top = `${rect.top + window.scrollY - 45}px`;
            this.floatingExplainBtn.style.left = `${rect.left + window.scrollX + (rect.width / 2) - 80}px`;
            this.floatingExplainBtn.classList.remove('hidden');
        } else {
            this.floatingExplainBtn.classList.add('hidden');
        }
    }

    async explainSelectedText() {
        this.floatingExplainBtn.classList.add('hidden');
        this.switchAITab('explainer');
        
        this.explainerOriginal.textContent = `"${this.selectedText}"`;
        this.explainerLayman.innerHTML = `
            <div class="thinking-spinner">
                <i class="fa-solid fa-spinner fa-spin"></i> Analyzing clause & converting to layman language...
            </div>
        `;
        this.explainerCard.classList.remove('hidden');

        // Check if selection matches any article card directly
        let explanation = "";
        const cleanText = this.selectedText.toLowerCase();

        // Smart check in active country dataset
        const data = constitutionsData[this.currentCountry];
        if (data) {
            for (const key in data.content) {
                const docText = data.content[key].text.toLowerCase();
                // If selection contains or is part of a known article text
                if (docText.includes(cleanText) || cleanText.includes(docText.substring(0, 30))) {
                    explanation = data.content[key].layman;
                    break;
                }
            }
        }

        // Generic fallback translator if arbitrary text highlighted
        if (!explanation) {
            explanation = this.generateGenerativeLaymanExplanation(this.selectedText);
        }

        // Simulated network delay for premium AI feel
        setTimeout(() => {
            this.explainerLayman.innerHTML = explanation.replace(/\n/g, '<br>');
            this.showToast('Layman explanation ready!', 'success');
        }, 1200);
    }

    generateGenerativeLaymanExplanation(text) {
        let textLower = text.toLowerCase();
        let intro = "Here is a simplified explanation of this text:\n\n";
        
        // Dynamic semantic rules replacement
        let details = "";
        if (textLower.includes("equality before") || textLower.includes("equal protection")) {
            details = "• **Equality Guarantee**: It means that the laws of the country apply equally to all citizens. No one can claim special treatment or override standard rules, and courts must treat people in similar situations in the exact same manner.";
        } else if (textLower.includes("freedom of speech") || textLower.includes("expression")) {
            details = "• **Free Speech**: This guarantees your right to write, speak, post, draw, and share your ideas online or offline without government censorship. However, it can be restricted if it threatens national security, harms people's reputation, or incites riots.";
        } else if (textLower.includes("life") || textLower.includes("personal liberty")) {
            details = "• **Life & Liberty**: This guarantees that the government cannot arrest you, lock you up, or harm you without a valid legal trial. It protects your basic human existence and has been interpreted to include your right to privacy, clean water, and shelter.";
        } else if (textLower.includes("sovereign") || textLower.includes("sovereignty")) {
            details = "• **Sovereign power**: Means that the nation has absolute power and independence. No outside country or king can dictate what laws the nation writes or how it governs its citizens.";
        } else if (textLower.includes("deprived") || textLower.includes("deprive")) {
            details = "• **Deprivation limit**: The state is restricted from taking away your property, freedoms, or rights unless they pass a specific law that justifies it and follow proper court systems.";
        } else {
            // General glossary translation
            let words = [];
            if (textLower.includes("hereby")) words.push("**hereby** (in this document)");
            if (textLower.includes("shall")) words.push("**shall** (must/is required to)");
            if (textLower.includes("vested")) words.push("**vested** (given directly to)");
            if (textLower.includes("abridge")) words.push("**abridge** (cut short/violate)");
            if (textLower.includes("infringed")) words.push("**infringed** (limited/broken)");
            if (textLower.includes("jurisdiction")) words.push("**jurisdiction** (legal boundary of authority)");
            if (textLower.includes("amendment")) words.push("**amendment** (update/addition to the law)");

            details = `This clause defines specific administrative boundaries and operational instructions.\n\nKey translations:\n` + 
                      (words.length > 0 ? words.map(w => `• ${w}`).join("\n") : "• **Legal mandate**: It enforces strict compliance on government authorities to act strictly within their authorized guidelines, protecting citizen liberties.") + 
                      `\n\n**Core meaning:** You have the right to challenge any actions that bypass these strict guidelines in court.`;
        }

        return intro + details;
    }

    // --------------------------------------------------------------------------
    // AI CHATBOT LOGIC
    // --------------------------------------------------------------------------

    switchAITab(tab) {
        this.activeAITab = tab;
        
        // UI tabs update
        this.aiTabBtns.forEach(btn => {
            if (btn.getAttribute('data-tab') === tab) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Panels display update
        this.aiPanels.forEach(panel => {
            if (panel.id === `panel-${tab}`) {
                panel.classList.add('active');
            } else {
                panel.classList.remove('active');
            }
        });
    }

    handleChatSubmit(e, keywordOverride = null) {
        if (e) e.preventDefault();
        
        const text = this.chatInput.value.trim();
        if (!text && !keywordOverride) return;

        // If user input
        if (text) {
            this.addUserMessage(text);
            this.chatInput.value = '';
        }

        // Determine matching responses
        this.simulateThinkingAndReply(text, keywordOverride);
    }

    addUserMessage(text) {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const sender = this.currentUser ? this.currentUser.name : "Guest Reader";
        
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message user-message';
        msgDiv.innerHTML = `
            <div class="message-sender">${sender} <i class="fa-solid fa-user-tie"></i></div>
            <div class="message-content">${this.escapeHtml(text)}</div>
            <span class="message-time">${time}</span>
        `;
        this.chatMessages.appendChild(msgDiv);
        this.scrollToBottom();
    }

    addSystemMessage(text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message system-message';
        msgDiv.style.alignSelf = 'center';
        msgDiv.style.background = 'rgba(255,255,255,0.02)';
        msgDiv.style.border = '1px dashed var(--border-glass)';
        msgDiv.style.fontSize = '0.8rem';
        msgDiv.style.color = 'var(--text-muted)';
        msgDiv.style.padding = '6px 12px';
        msgDiv.innerHTML = `<i class="fa-solid fa-circle-info"></i> ${text}`;
        this.chatMessages.appendChild(msgDiv);
        this.scrollToBottom();
    }

    simulateThinkingAndReply(query, keywordOverride) {
        // Add skeleton thinking message
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const skeletonDiv = document.createElement('div');
        skeletonDiv.className = 'message ai-message';
        skeletonDiv.innerHTML = `
            <div class="message-sender"><i class="fa-solid fa-robot"></i> Constitution AI</div>
            <div class="message-content"><i class="fa-solid fa-spinner fa-spin"></i> Consulting ${constitutionsData[this.currentCountry].title} databases...</div>
            <span class="message-time">${time}</span>
        `;
        this.chatMessages.appendChild(skeletonDiv);
        this.scrollToBottom();

        // Heuristic analysis of question
        const queryLower = query.toLowerCase();
        let matchedKey = keywordOverride;

        if (!matchedKey) {
            // Scan through database prompts for this country
            const keys = Object.keys(aiResponses[this.currentCountry] || {});
            for (const k of keys) {
                if (queryLower.includes(k) || k.includes(queryLower)) {
                    matchedKey = k;
                    break;
                }
            }
        }

        // General questions keywords
        if (!matchedKey) {
            if (queryLower.includes("hello") || queryLower.includes("hi ") || queryLower.includes("hey")) {
                matchedKey = "hello";
            } else if (queryLower.includes("rights") || queryLower.includes("freedom")) {
                matchedKey = "rights";
            } else if (queryLower.includes("preamble")) {
                matchedKey = "preamble";
            } else if (queryLower.includes("court") || queryLower.includes("judge") || queryLower.includes("judiciary")) {
                matchedKey = "court";
            } else if (queryLower.includes("amend")) {
                matchedKey = "amendment";
            }
        }

        let response = "";
        if (matchedKey === "hello") {
            response = `Hello! I am ready to answer any questions regarding the **${constitutionsData[this.currentCountry].title}**. What specific article, history, or separation of powers details would you like to discuss?`;
        } else {
            // Look up response in database
            const countryDB = aiResponses[this.currentCountry] || {};
            response = countryDB[matchedKey];
            
            // Fallback general response
            if (!response) {
                response = `I have analyzed your query about the **${constitutionsData[this.currentCountry].title}**. \n\nThis framework operates under a democratic principle where state institutions are governed by written codes (or key statutes). \n\nIf you want more detailed analysis on this topic, try using one of the pre-set **quick prompt tags** below the input bar, or select a text segment in the document reader to trigger the **Layman Explainer** popup panel!`;
            }
        }

        // Simulate typing animation
        setTimeout(() => {
            skeletonDiv.querySelector('.message-content').innerHTML = '';
            const contentContainer = skeletonDiv.querySelector('.message-content');
            
            // Typewriter effect
            let words = response.split(' ');
            let i = 0;
            const timer = setInterval(() => {
                if (i < words.length) {
                    contentContainer.innerHTML += (i === 0 ? '' : ' ') + words[i];
                    this.scrollToBottom();
                    i++;
                } else {
                    clearInterval(timer);
                    this.showToast('AI response loaded', 'success');
                }
            }, 30); // 30ms per word
            
        }, 1200); // 1.2s thinking time
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, function(m) { return map[m]; });
    }

    // --------------------------------------------------------------------------
    // MINDMAP GENERATOR LOGIC (MERMAID)
    // --------------------------------------------------------------------------

    initMermaid() {
        // Obsolete - removed duplicate initialization to prevent deadlock
    }

    renderHTMLMindmapFallback(country, mapType) {
        const countryDB = mindmapsStructuredData[country];
        if (!countryDB) return;
        const mapData = countryDB[mapType];
        if (!mapData) return;

        let branchesHtml = mapData.branches.map(b => `
            <div class="fallback-branch">
                <div class="fallback-node fallback-branch-title"><i class="fa-solid fa-code-branch"></i> ${b.title}</div>
                <div class="fallback-leaves">
                    ${b.leaves.map(l => `<div class="fallback-node fallback-leaf">${l}</div>`).join('')}
                </div>
            </div>
        `).join('');

        this.mindmapCanvas.innerHTML = `
            <div class="fallback-mindmap">
                <div class="fallback-node fallback-root"><i class="fa-solid fa-circle-nodes"></i> ${mapData.root}</div>
                <div class="fallback-branches">
                    ${branchesHtml}
                </div>
            </div>
        `;
    }

    async generateMindmap(mapType) {
        // Highlight active mindmap action buttons
        this.mindmapActions.forEach(btn => {
            if (btn.getAttribute('data-map') === mapType) {
                btn.classList.add('btn-primary');
                btn.classList.remove('btn-secondary');
            } else {
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-secondary');
            }
        });

        const countryMaps = mindmapsData[this.currentCountry];
        if (!countryMaps) return;

        const code = countryMaps[mapType];
        if (!code) return;

        this.mindmapCanvas.innerHTML = `
            <div class="canvas-placeholder">
                <i class="fa-solid fa-spinner fa-spin"></i>
                <p>Generating Mermaid.js chart nodes...</p>
            </div>
        `;

        if (typeof mermaid === 'undefined') {
            console.warn("Mermaid is not loaded. Rendering HTML fallback mindmap.");
            setTimeout(() => {
                this.renderHTMLMindmapFallback(this.currentCountry, mapType);
            }, 300);
            return;
        }

        // Render Mermaid Diagram
        setTimeout(async () => {
            try {
                // Mermaid v10+ render API
                const id = 'mermaid-chart-' + Math.floor(Math.random() * 10000);
                const { svg } = await mermaid.render(id, code);
                this.mindmapCanvas.innerHTML = svg;
            } catch (e) {
                console.error("Mermaid Render Error, falling back to HTML mindmap:", e);
                this.renderHTMLMindmapFallback(this.currentCountry, mapType);
            }
        }, 300);
    }

    // --------------------------------------------------------------------------
    // TOAST NOTIFICATIONS
    // --------------------------------------------------------------------------

    showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let icon = '<i class="fa-solid fa-circle-check" style="color: var(--success)"></i>';
        if (type === 'danger') {
            icon = '<i class="fa-solid fa-triangle-exclamation" style="color: var(--danger)"></i>';
        }
        
        toast.innerHTML = `
            ${icon}
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        // Trigger reflow & slide in
        setTimeout(() => toast.classList.add('active'), 50);
        
        // Remove toast
        setTimeout(() => {
            toast.classList.remove('active');
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }
}

// Instantiate App on load
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ConstitutionApp();
});
