/* 작업지시서 34 — arkone-prugio.site 메인: 오피스텔·상가 사전고객등록 카드(OtFeature) 자리에 「103㎡B 선착순 신청」 구역.
   · 디자인은 작업지시서 33 랜딩 v1 의 103㎡B 챕터와 같다(같은 CSS /landing-v1/landing-v1.css, 같은 이미지). 문구·버튼만 다르다.
   · 루트에 id="lv1" 을 쓰지 않는다(랜딩 전용 하단바·사이트 하단바 숨김 규칙이 켜지지 않게).
   · 이 파일과 src/landing-v1/b103-feature.html 은 고치지 말고 그대로 쓴다. */
import fragment from "@/landing-v1/b103-feature.html?raw";

export function B103Feature() {
  return (
    <div
      className="lv1 ak-b103-feature"
      data-v="hq"
      data-tel="1833-3872"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: fragment }}
    />
  );
}
