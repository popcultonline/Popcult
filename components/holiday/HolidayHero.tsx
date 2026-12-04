import Image from "next/image";
import { MapPin } from "lucide-react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { decemberSpecials } from "@/data/season";
import styles from "./HolidayHero.module.css";

export function HolidayHero({ festive }: { festive: boolean }) {
  return <section className={styles.hero} aria-labelledby="holiday-title">
    <div className={styles.stage}>
      <div className={styles.copy}>
        <h1 id="holiday-title">Big smiles.<br /><em>Little red tags.</em></h1>
        <p className={styles.intro}>December specials. In store.</p>
        <div className={styles.actions}>
          <TrackedLink href="/locations" eventName="find_store_click" eventProperties={{placement:"holiday_hero",campaign:"december-red-tags"}} className={styles.button}><MapPin size={18} aria-hidden="true" />Find a Store</TrackedLink>
        </div>
      </div>
      <div className={styles.art}>
        <span className={styles.starOne} aria-hidden="true">✦</span><span className={styles.starTwo} aria-hidden="true">✧</span>
        {festive && <Image className={styles.tree} src="/holiday/tree.svg" alt="" width={180} height={220} />}
        <Image className={festive ? styles.padoru : styles.tree} src={festive ? "/holiday/padoru.png" : "/holiday/gift.svg"} alt={festive ? "Padoru Nero in a Santa outfit" : ""} width={1024} height={1132} sizes="(max-width: 700px) 80px, 210px" priority />
        <div className={styles.tag}>
          <span className={styles.hole} aria-hidden="true" />
          <p><strong>Selection varies<br />by store.</strong></p>
        </div>
        <Image className={styles.gift} src="/holiday/gift.svg" alt="" width={120} height={120} />
      </div>
    </div>
    <div id="december-specials" className={styles.specials}>
      <h2>Look for the red tags.</h2>
      <div className={styles.specialsBody}><ul>{decemberSpecials.map(name=><li key={name}>{name}</li>)}</ul><p>Selected items vary by store. See red tags for prices.</p></div>
    </div>
    <p className={styles.credit}>Holiday artwork: <a href="https://github.com/twitter/twemoji">Twemoji</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
  </section>;
}
