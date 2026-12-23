/**
 * Podfile'in post_install adimina, hedefi dusuk kalan podlari yukselten bir
 * dongu ekler.
 *
 * Neden gerekiyor: expo-build-properties yalnizca Podfile'daki
 * `platform :ios` satirini ayarliyor. Kendi podspec'inde daha dusuk bir
 * deployment target yazan podlar bu satiri gecersiz kiliyor ve guncel
 * Xcode surumleri bu hedeflerde derlemeyi reddediyor. Bu projede dusuk kalanlar:
 *   Google-Mobile-Ads-SDK / UserMessagingPlatform  12.0
 *   react-native-maps                              11.0
 *   RNCAsyncStorage                                13.4
 *
 * Daha once ayni duzeltme ios/Podfile'a elle yapiliyordu; ios/ gitignore'da
 * oldugu ve her `expo prebuild` dosyayi bastan urettigi icin yama kayboluyordu.
 * Eklenti olarak prebuild'den sonra kendi kendine yeniden uygulaniyor.
 */
const { withDangerousMod } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

const MARKER = '# vuslat:pod-deployment-target';

const withPodDeploymentTarget = (config, { deploymentTarget = '15.1' } = {}) =>
  withDangerousMod(config, [
    'ios',
    (cfg) => {
      const podfile = path.join(cfg.modRequest.platformProjectRoot, 'Podfile');
      let contents = fs.readFileSync(podfile, 'utf8');

      if (contents.includes(MARKER)) {
        return cfg;
      }

      // react_native_post_install(...) cagrisindan sonraki ilk "  end" satirini bul:
      // boylece cagrinin argumanlari surumden surume degisse de capa tutuyor.
      const callIndex = contents.indexOf('react_native_post_install(');
      if (callIndex === -1) {
        throw new Error(
          'withPodDeploymentTarget: Podfile icinde react_native_post_install bulunamadi.'
        );
      }
      const endMatch = /^  end$/m.exec(contents.slice(callIndex));
      if (!endMatch) {
        throw new Error(
          'withPodDeploymentTarget: post_install blogunun sonu bulunamadi.'
        );
      }
      const insertAt = callIndex + endMatch.index;

      const snippet =
        `\n    ${MARKER}\n` +
        `    bump = lambda do |t|\n` +
        `      t.build_configurations.each do |c|\n` +
        `        if c.build_settings['IPHONEOS_DEPLOYMENT_TARGET'].to_f < ${deploymentTarget}\n` +
        `          c.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '${deploymentTarget}'\n` +
        `        end\n` +
        `      end\n` +
        `    end\n` +
        `    installer.pods_project.targets.each { |t| bump.call(t) }\n` +
        `    installer.generated_projects.each { |pr| pr.targets.each { |t| bump.call(t) } }\n`;

      contents = contents.slice(0, insertAt) + snippet + contents.slice(insertAt);
      fs.writeFileSync(podfile, contents);
      return cfg;
    },
  ]);

module.exports = withPodDeploymentTarget;
