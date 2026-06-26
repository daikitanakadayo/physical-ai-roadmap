// ===== 用語の依存関係マップ（テックツリー用）=====
// 「key の用語を理解するには、value の用語が分かっている必要がある」
// 空配列 [] = 出発点（前提なし）。これを元に自動レイアウトでツリーを描く。
window.DEPS = {

/* 02 深層学習基礎（出発点） */
'nn':[], 'mlp':['nn'], 'activation':['nn'], 'batchnorm':['nn'], 'dropout':['nn'],
'grad-descent':['nn'], 'backprop':['grad-descent'], 'overfitting':['nn'],

/* 03 ロボティクス基礎（出発点） */
'robot':[], 'link':['robot'], 'joint':['link'], 'actuator':['joint'], 'end-effector':['link'],
'dof':['joint'], 'torque':['actuator'], 'gain':['robot'], 'fk':['dof'], 'ik':['fk'], 'jacobian':['ik'],
'pd':['gain','torque'], 'pid':['pd'], 'torque-ctrl':['torque','pd'], 'impedance':['torque-ctrl'],
'holonomic':['dof'], 'legged':['joint'], 'biped':['legged'], 'quadruped':['legged'],
'humanoid':['biped'], 'mobile-manip':['end-effector','robot'], 'uav':['robot'], 'cobot':['robot'],

/* 01 Physical AI 概念 */
'physical-ai':['robot','nn'], 'embodied-ai':['physical-ai'], 'cerebral':['physical-ai'],
'cps':['physical-ai'], 'digital-twin':['cps'], 'sim2real-concept':['physical-ai'],
'sim2sim':['sim2real-concept'], 'reality-gap':['sim2real-concept'], 'sys-id':['reality-gap'],
'foundation-model-r':['physical-ai','nn'], 'world-model':['foundation-model-r'],

/* 04 センシング・知覚 */
'lidar':['robot'], 'rgbd':['robot'], 'imu':['robot'], 'odometry':['imu'], 'heightmap':['lidar'],
'slam':['lidar','odometry'], 'pointcloud':['lidar'], 'force-sensor':['torque'],
'proprioception':['imu'], 'exteroception':['lidar','rgbd'],

/* 05 シミュレーション環境 */
'physics-sim':['robot'], 'rigid-body':['physics-sim'], 'articulated':['rigid-body','joint'],
'friction-model':['physics-sim'], 'contact-sim':['rigid-body','friction-model'],
'gpu-sim':['physics-sim','gpu'], 'headless':['physics-sim'], 'isaac-sim':['gpu-sim','physx'],
'mujoco':['contact-sim'], 'pybullet':['physics-sim'], 'gazebo':['physics-sim','ros'],
'physx':['contact-sim','gpu'], 'warp':['gpu','physics-sim'], 'manager-env':['isaac-sim'],
'scene-cfg':['manager-env'], 'obs-manager':['manager-env','obs','reward'],
'articulation-cfg':['scene-cfg','articulated'], 'event-term':['manager-env','domain-rand'],

/* 06 強化学習基礎 */
'rl':['nn'], 'agent':['rl'], 'env':['rl'], 'obs':['agent','env'], 'action':['agent','env'],
'reward':['rl'], 'mdp':['rl'], 'state-space':['mdp'], 'action-space':['mdp'],
'reward-fn':['reward','mdp'], 'policy':['agent','mlp'], 'value-fn':['reward','policy'],
'q-fn':['value-fn'], 'episode':['env'], 'discount':['reward'], 'explore':['policy'],
'model-free':['policy'], 'on-off-policy':['policy'], 'actor-critic':['policy','value-fn'],
'gae':['value-fn'], 'bootstrap':['value-fn'], 'ppo':['actor-critic','gae'], 'clip':['ppo'],
'entropy-reg':['policy','explore'], 'sac':['actor-critic','entropy-reg'], 'ddpg':['actor-critic','q-fn'],
'td3':['ddpg'], 'reward-shaping':['reward-fn'], 'curriculum':['reward-shaping'],
'hierarchical-rl':['policy','cerebral'], 'early-term':['episode'], 'inference':['policy','nn'],

/* 07 ロボット向けRL・Sim2Real */
'domain-rand':['reality-gap','sim2real-concept'], 'rand-schedule':['domain-rand','curriculum'],
'domain-adapt':['domain-rand'], 'privileged-info':['obs'], 'privileged-learn':['privileged-info','policy'],
'teacher-student':['privileged-learn'], 'asym-ac':['actor-critic','privileged-info'],
'residual-rl':['policy','pd'], 'contact-rich':['contact-sim','impedance'],
'whole-body-ctrl':['torque-ctrl','humanoid'], 'locomotion':['legged','policy'], 'gait':['locomotion'],
'stance-swing':['gait'], 'trot-gallop':['gait'], 'zero-shot':['domain-rand','sim2real-concept'],
'latency-rand':['domain-rand'], 'action-noise':['domain-rand'], 'motor-rand':['domain-rand','actuator'],
'mass-rand':['domain-rand'], 'friction-rand':['domain-rand','friction-model'],
'push-disturb':['domain-rand','robustness'], 'actuator-net':['sys-id','actuator'],
'phys-param-est':['sys-id','imu'], 'deploy-pipeline':['sim2real-concept','inference'],
'ctrl-freq':['inference'], 'decimation':['ctrl-freq'],

/* 08 観測・行動・報酬設計 */
'proprio-obs':['obs','proprioception'], 'hist-buf':['obs'], 'action-scale':['action'],
'joint-mode':['torque-ctrl','pd-target'], 'pd-target':['pd','action'], 'default-joint':['joint'],
'joint-limit':['joint','reward-fn'], 'rew-scale':['reward-fn'], 'alive-bonus':['reward-fn'],
'term-penalty':['reward-fn','early-term'], 'tracking-rew':['reward-fn','vel-cmd'],
'base-vel':['tracking-rew'], 'foot-contact':['force-sensor','gait'], 'air-time':['foot-contact'],
'stumble':['foot-contact'], 'symmetry':['gait','reward-fn'], 'reg-rew':['reward-fn'],
'vel-cmd':['action'], 'stepping-stone':['locomotion','heightmap'],

/* 09 学習インフラ・評価・デバッグ */
'vec-env':['env','gpu-sim'], 'num-envs':['vec-env'], 'rollout-buf':['episode'],
'minibatch':['rollout-buf'], 'lr-sched':['grad-descent'], 'kl-stop':['ppo','kl-div'],
'losses':['actor-critic','backprop'], 'grad-clip':['backprop'], 'obs-norm':['obs'],
'checkpoint':['inference'], 'reward-curve':['reward'], 'tensorboard':['reward-curve'],
'ep-len':['episode'], 'fall-rate':['early-term'], 'rollout':['policy','inference'],
'ablation':['reward-fn'], 'convergence':['reward-curve'], 'sample-eff':['convergence'],
'robustness':['domain-rand'], 'generalization':['overfitting','domain-rand'],
'success-rate':['episode'], 'kl-div':['policy','ppo'],

/* 10 先端AI・模倣学習・計画 */
'demo-data':['policy'], 'imitation':['policy','demo-data'], 'bc':['imitation'],
'offline-rl':['rl','demo-data'], 'llm':['nn'], 'vlm':['nn','llm'], 'vla':['vlm','foundation-model-r'],
'diffusion-policy':['policy','demo-data'], 'flow-matching':['diffusion-policy'],
'tokenization':['llm','action'], 'motion-plan':['ik'], 'path-plan':['motion-plan'],
'traj-opt':['motion-plan'], 'mpc':['world-model','traj-opt'], 'task-plan':['cerebral'],
'behavior-tree':['task-plan'], 'fsm':['task-plan'],

/* 11 ハードウェア・インフラ */
'gpu':[], 'nvidia-arch':['gpu'], 'datacenter-gpu':['nvidia-arch'], 'geforce':['nvidia-arch'],
'edge':['gpu'], 'jetson':['edge'], 'ros':['robot'], 'dds':['ros'], 'ros2':['ros','dds'],
'urdf':['ros','link'], 'mjcf':['mujoco','link'], 'usd':['isaac-sim'],
'unitree-sdk':['ros2','quadruped'], 'go2-mode':['unitree-sdk'], 'go2-urdf':['urdf','usd'],
'api-level':['unitree-sdk','torque-ctrl'], 'gearbox':['actuator'], 'qdd':['actuator','gearbox'],
'backdrive':['qdd'], 'dd':['actuator'], 'bldc':['actuator'], 'sea':['actuator'],
'proprio-ctrl':['qdd','torque-ctrl'], 'transparency':['backdrive'], 'tethered':['robot'],
'liion':['robot'], 'bms':['liion'], 'c-rate':['liion'], 'energy-density':['liion'],
'payload':['robot'], 'joule':['torque'], 'thermal':['joule'], 'liquid-cool':['thermal'],
'air-cool':['thermal'], 'throttling':['thermal','gpu'],

/* 12 安全性・産業応用・主要企業（ゴール） */
'safety-constraint':['robot'], 'safe-rl':['rl','safety-constraint'],
'constrained-mdp':['mdp','safe-rl'], 'failsafe':['safety-constraint'], 'hri':['cobot'],
'xai':['nn'], 'loco-manip':['locomotion','mobile-manip'], 'auto-nav':['slam','path-plan'],
'grasping':['end-effector','ik'], 'welding-robot':['grasping','whole-body-ctrl'],
'inspection-robot':['auto-nav','uav'], 'logistics-robot':['auto-nav','grasping'],
'agri-robot':['auto-nav'], 'medical-robot':['grasping','hri'],
'tesla':['humanoid','whole-body-ctrl'], 'unitree':['quadruped','humanoid'],
'boston':['humanoid','locomotion'], 'deep-robotics':['quadruped'], 'figure-ai':['humanoid','vla'],
'agility':['biped'], '1x':['humanoid'], 'sanctuary':['grasping','humanoid'],
'apptronik':['humanoid'], 'fourier':['humanoid','medical-robot'], 'deepmind':['vla','foundation-model-r']

};
